package com.englishpractice.backend.controller;

import com.englishpractice.backend.dto.ForgotPasswordRequest;
import com.englishpractice.backend.dto.LoginRequest;
import com.englishpractice.backend.dto.LoginResponse;
import com.englishpractice.backend.dto.RefreshResponse;
import com.englishpractice.backend.dto.RegisterRequest;
import com.englishpractice.backend.dto.RegisterResponse;
import com.englishpractice.backend.dto.ResetPasswordRequest;
import com.englishpractice.backend.exception.UnauthorizedException;
import com.englishpractice.backend.service.AuthService;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import java.util.Arrays;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/v1/auth")
public class AuthController {
  private final AuthService authService;

  @PostMapping("/register")
  public ResponseEntity<RegisterResponse> register(@Valid @RequestBody RegisterRequest request) {
    return ResponseEntity.status(HttpStatus.CREATED).body(authService.register(request));
  }

  @PostMapping("/forgot-password")
  public ResponseEntity<String> forgotPassword(@Valid @RequestBody ForgotPasswordRequest request) {
    authService.processForgotPassword(request);
    // Trả về ApiResponse theo đúng format chuẩn của hệ thống
    return ResponseEntity.ok("Liên kết đặt lại mật khẩu đã được gửi vào email của bạn.");
  }

  @PostMapping("/reset-password")
  public ResponseEntity<Void> resetPassword(@Valid @RequestBody ResetPasswordRequest request) {
    authService.resetPassword(request);

    return ResponseEntity.noContent().build();
  }

  @PostMapping("/login")
  public LoginResponse login(@Valid @RequestBody LoginRequest request) {
    return authService.login(request);
  }

  @PostMapping("/refresh")
  public RefreshResponse refresh(HttpServletRequest request) {

    if (request.getCookies() == null) {
      throw new UnauthorizedException("Không tìm thấy Refresh Token");
    }

    String refreshToken =
        Arrays.stream(request.getCookies())
            .filter(cookie -> "refreshToken".equals(cookie.getName()))
            .findFirst()
            .map(Cookie::getValue)
            .orElseThrow(() -> new UnauthorizedException("Không tìm thấy Refresh Token đính kèm"));

    return authService.refresh(refreshToken);
  }
}
