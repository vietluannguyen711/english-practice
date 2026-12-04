package com.englishpractice.backend.service;

import com.englishpractice.backend.dto.UpdateUserProfileRequest;
import com.englishpractice.backend.dto.UpdateUserProfileResponse;
import com.englishpractice.backend.dto.UserProfileResponse;
import com.englishpractice.backend.entity.User;
import com.englishpractice.backend.repository.UserRepository;
import java.util.Optional;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class UserService {
  private final UserRepository userRepository;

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
}
