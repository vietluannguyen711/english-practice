package com.englishpractice.backend.service;

import com.englishpractice.backend.dto.UpdateUserProfileRequest;
import com.englishpractice.backend.dto.UpdateUserProfileResponse;
import com.englishpractice.backend.dto.UploadAvatarResponse;
import com.englishpractice.backend.dto.UserProfileResponse;
import com.englishpractice.backend.entity.User;
import com.englishpractice.backend.repository.UserRepository;
import java.io.IOException;
import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.Optional;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.transaction.support.TransactionSynchronization;
import org.springframework.transaction.support.TransactionSynchronizationManager;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

@Service
@RequiredArgsConstructor
public class UserService {
  private final UserRepository userRepository;

  @Value("${app.upload.avatar-dir}")
  private String avatarUploadDir;

  public UserProfileResponse getCurrentUser() {
    User currentUser = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
    return UserProfileResponse.builder()
        .id(currentUser.getId())
        .firstName(currentUser.getFirstName())
        .lastName(currentUser.getLastName())
        .email(currentUser.getEmail())
        .dateOfBirth(currentUser.getDateOfBirth())
        .role(currentUser.getRole())
        .avatar(currentUser.getAvatar())
        .build();
  }

  public Optional<User> findByEmail(String email) {
    return userRepository.findByEmail(email);
  }

  public void createUser(User user) {
    userRepository.save(user);
  }

  @Transactional
  public UpdateUserProfileResponse updateCurrentUserProfile(UpdateUserProfileRequest request) {
    User currentUser = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();

    currentUser.setFirstName(request.getFirstName());
    currentUser.setLastName(request.getLastName());
    currentUser.setDateOfBirth(request.getDateOfBirth());
    User updatedUser = userRepository.save(currentUser);
    return UpdateUserProfileResponse.builder()
        .firstName(updatedUser.getFirstName())
        .lastName(updatedUser.getLastName())
        .dateOfBirth(updatedUser.getDateOfBirth())
        .build();
  }

  @Transactional
  public UploadAvatarResponse updateCurrentUserAvatar(MultipartFile file) {
    if (file == null || file.isEmpty()) {
      throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Vui lòng chọn ảnh đại diện.");
    }

    if (file.getSize() > 5 * 1024 * 1024) {
      throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Dung lượng ảnh tối đa là 5 MB.");
    }

    String extension = getImageExtension(file);

    if (extension == null) {
      throw new ResponseStatusException(
          HttpStatus.BAD_REQUEST, "Chỉ chấp nhận ảnh JPG, JPEG, PNG hoặc WEBP.");
    }

    User currentUser = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();

    String fileName = UUID.randomUUID() + "." + extension;
    Path uploadPath = Paths.get(avatarUploadDir).toAbsolutePath().normalize();
    Path filePath = uploadPath.resolve(fileName).normalize();

    try {
      Files.createDirectories(uploadPath);

      try (InputStream inputStream = file.getInputStream()) {
        Files.copy(inputStream, filePath);
      }
    } catch (IOException e) {
      throw new ResponseStatusException(
          HttpStatus.INTERNAL_SERVER_ERROR, "Không thể lưu ảnh đại diện.");
    }

    String oldAvatar = currentUser.getAvatar();
    String avatarUrl = "/uploads/avatars/" + fileName;

    currentUser.setAvatar(avatarUrl);
    userRepository.save(currentUser);

    // Chỉ xóa ảnh cũ sau khi transaction cập nhật User commit thành công.
    if (oldAvatar != null && oldAvatar.startsWith("/uploads/avatars/")) {
      TransactionSynchronizationManager.registerSynchronization(
          new TransactionSynchronization() {
            @Override
            public void afterCommit() {
              try {
                String oldFileName = Paths.get(oldAvatar).getFileName().toString();

                Files.deleteIfExists(uploadPath.resolve(oldFileName));
              } catch (IOException ignored) {
                // Không ảnh hưởng đến kết quả cập nhật avatar.
              }
            }
          });
    }

    return new UploadAvatarResponse(avatarUrl);
  }

  private String getImageExtension(MultipartFile file) {
    try (InputStream input = file.getInputStream()) {
      byte[] header = input.readNBytes(12);

      // JPEG
      if (header.length >= 3
          && (header[0] & 0xFF) == 0xFF
          && (header[1] & 0xFF) == 0xD8
          && (header[2] & 0xFF) == 0xFF) {
        return "jpg";
      }

      // PNG
      if (header.length >= 8
          && (header[0] & 0xFF) == 0x89
          && header[1] == 'P'
          && header[2] == 'N'
          && header[3] == 'G'
          && header[4] == 0x0D
          && header[5] == 0x0A
          && header[6] == 0x1A
          && header[7] == 0x0A) {
        return "png";
      }

      // WEBP
      if (header.length >= 12
          && new String(header, 0, 4).equals("RIFF")
          && new String(header, 8, 4).equals("WEBP")) {
        return "webp";
      }

      return null;
    } catch (IOException e) {
      return null;
    }
  }
}
