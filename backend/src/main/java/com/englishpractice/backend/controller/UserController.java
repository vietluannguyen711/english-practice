package com.englishpractice.backend.controller;

import com.englishpractice.backend.dto.UpdateUserProfileRequest;
import com.englishpractice.backend.dto.UpdateUserProfileResponse;
import com.englishpractice.backend.dto.UploadAvatarResponse;
import com.englishpractice.backend.dto.UserProfileResponse;
import com.englishpractice.backend.service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/v1/users")
@RequiredArgsConstructor
public class UserController {
  private final UserService userService;

  @GetMapping("/me")
  public UserProfileResponse getCurrentUser() {
    return userService.getCurrentUser();
  }

  @PutMapping("/me")
  public UpdateUserProfileResponse updateCurrentUser(
      @Valid @RequestBody UpdateUserProfileRequest request) {
    return userService.updateCurrentUserProfile(request);
  }

  @PutMapping(value = "/me/avatar", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
  public UploadAvatarResponse updateCurrentUserAvatar(
      @RequestParam("avatar") MultipartFile avatar) {
    return userService.updateCurrentUserAvatar(avatar);
  }
}
