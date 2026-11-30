package com.englishpractice.backend.config;

import com.englishpractice.backend.dto.LoginResponse;
import com.englishpractice.backend.entity.User;
import com.englishpractice.backend.entity.UserOauthProvider;
import com.englishpractice.backend.enums.SocialProvider;
import com.englishpractice.backend.enums.UserRole;
import com.englishpractice.backend.service.AuthService;
import com.englishpractice.backend.service.UserOauthProviderService;
import com.englishpractice.backend.service.UserService;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.util.Map;
import java.util.Optional;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.Authentication;
import org.springframework.security.oauth2.client.authentication.OAuth2AuthenticationToken;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.security.web.authentication.AuthenticationSuccessHandler;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class OAuth2SuccessHandler implements AuthenticationSuccessHandler {

  private final AuthService authService;
  private final UserService userService;
  private final UserOauthProviderService userOauthProviderService;

  @Value("${FRONTEND_URL}")
  private String frontendUrl;

  @Override
  public void onAuthenticationSuccess(
      HttpServletRequest request, HttpServletResponse response, Authentication authentication)
      throws IOException, ServletException {
    OAuth2User oauth2User = (OAuth2User) authentication.getPrincipal();

    String registrationId =
        ((OAuth2AuthenticationToken) authentication).getAuthorizedClientRegistrationId();
    String email = oauth2User.getAttribute("email");
    if (email == null) {
      response.sendRedirect(frontendUrl + "/auth");
      return;
    }
    String providerUserId = null;
    String firstName = null;
    String lastName = null;
    String avatar = null;
    SocialProvider provider = null;

    if ("google".equals(registrationId)) {
      provider = SocialProvider.GOOGLE;
      providerUserId = oauth2User.getAttribute("sub");
      if (providerUserId == null || provider == null) {
        response.sendRedirect(frontendUrl + "/auth?error=invalid_provider");
        return;
      }

      Boolean emailVerified = oauth2User.getAttribute("email_verified");

      if (!Boolean.TRUE.equals(emailVerified)) {
        response.sendRedirect(frontendUrl + "/auth?error=email_not_verified");
        return;
      }

      firstName = oauth2User.getAttribute("given_name");
      lastName = oauth2User.getAttribute("family_name");
      avatar = oauth2User.getAttribute("picture");

    } else if ("facebook".equals(registrationId)) {
      provider = SocialProvider.FACEBOOK;
      providerUserId = oauth2User.getAttribute("id");
      if (providerUserId == null || provider == null) {
        response.sendRedirect(frontendUrl + "/auth?error=invalid_provider");
        return;
      }

      firstName = oauth2User.getAttribute("first_name");
      lastName = oauth2User.getAttribute("last_name");

      Map<String, Object> picture = oauth2User.getAttribute("picture");
      if (picture != null) {
        Map<String, Object> data = (Map<String, Object>) picture.get("data");
        if (data != null) {
          avatar = (String) data.get("url");
        }
      }
    } else {
      response.sendRedirect(frontendUrl + "/auth?error=invalid_provider");
      return;
    }

    Optional<UserOauthProvider> linkedUser =
        userOauthProviderService.findLinkedUser(provider, providerUserId);

    if (linkedUser.isPresent()) {
      User user = linkedUser.get().getUser();
      if (!user.isActive()) {
        response.sendRedirect(frontendUrl + "/auth?error=login_denied");
        return;
      }
      LoginResponse loginResponse = authService.createLoginResponse(user);

      // Thiết lập HttpOnly Cookies
      // Redirect về Frontend

      // set HttpOnly cookies
      addCookieAndRedirect(request, response, loginResponse);

      return;
    }

    // Tiếp tục xử lý bước 4: kiểm tra email
    Optional<User> optionalUser = userService.findByEmail(email);

    if (optionalUser.isPresent()) {
      // từ chối đăng nhập
      response.sendRedirect(frontendUrl + "/auth?error=login_denied");
      return;
    }

    // tạo User mới, và liên kết
    User newUser =
        User.builder()
            .email(email)
            .role(UserRole.ROLE_USER)
            .isActive(true)
            .avatar(avatar)
            .firstName(firstName)
            .lastName(lastName)
            .build();

    UserOauthProvider userOauthProvider =
        UserOauthProvider.builder()
            .provider(provider)
            .providerId(providerUserId)
            .user(newUser)
            .build();
    User savedUser = userOauthProviderService.createUserAndLink(newUser, userOauthProvider);
    if (!savedUser.isActive()) {
      response.sendRedirect(frontendUrl + "/auth?error=login_denied");
      return;
    }
    LoginResponse loginResponse = authService.createLoginResponse(savedUser);

    // Thiết lập HttpOnly Cookies
    // Redirect về Frontend

    addCookieAndRedirect(request, response, loginResponse);
  }

  private void addCookieAndRedirect(
      HttpServletRequest request, HttpServletResponse response, LoginResponse loginResponse)
      throws IOException {
    Cookie accessTokenCookie = new Cookie("accessToken", loginResponse.getAccessToken());
    accessTokenCookie.setHttpOnly(true);
    accessTokenCookie.setSecure(request.isSecure());
    accessTokenCookie.setPath("/");
    accessTokenCookie.setMaxAge(60 * 60);

    Cookie refreshTokenCookie = new Cookie("refreshToken", loginResponse.getRefreshToken());
    refreshTokenCookie.setHttpOnly(true);
    refreshTokenCookie.setSecure(request.isSecure());
    refreshTokenCookie.setPath("/");
    refreshTokenCookie.setMaxAge(7 * 24 * 60 * 60);

    response.addCookie(accessTokenCookie);
    response.addCookie(refreshTokenCookie);
    response.sendRedirect(frontendUrl);
  }
}
