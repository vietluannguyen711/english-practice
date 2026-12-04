package com.englishpractice.backend.config;

import jakarta.servlet.http.HttpServletRequest;
import java.util.HashMap;
import java.util.Map;
import org.springframework.security.oauth2.client.registration.ClientRegistrationRepository;
import org.springframework.security.oauth2.client.web.DefaultOAuth2AuthorizationRequestResolver;
import org.springframework.security.oauth2.client.web.OAuth2AuthorizationRequestRedirectFilter;
import org.springframework.security.oauth2.client.web.OAuth2AuthorizationRequestResolver;
import org.springframework.security.oauth2.core.endpoint.OAuth2AuthorizationRequest;

public class GoogleOAuth2AuthorizationRequestResolver
    implements OAuth2AuthorizationRequestResolver {

  private final DefaultOAuth2AuthorizationRequestResolver defaultResolver;

  public GoogleOAuth2AuthorizationRequestResolver(
      ClientRegistrationRepository clientRegistrationRepository) {
    this.defaultResolver =
        new DefaultOAuth2AuthorizationRequestResolver(
            clientRegistrationRepository,
            OAuth2AuthorizationRequestRedirectFilter.DEFAULT_AUTHORIZATION_REQUEST_BASE_URI);
  }

  @Override
  public OAuth2AuthorizationRequest resolve(HttpServletRequest request) {
    return customize(defaultResolver.resolve(request));
  }

  @Override
  public OAuth2AuthorizationRequest resolve(
      HttpServletRequest request, String clientRegistrationId) {
    return customize(defaultResolver.resolve(request, clientRegistrationId));
  }

  private OAuth2AuthorizationRequest customize(OAuth2AuthorizationRequest authorizationRequest) {

    if (authorizationRequest == null
        || !"google".equals(authorizationRequest.getAttribute("registration_id"))) {
      return authorizationRequest;
    }

    Map<String, Object> parameters = new HashMap<>(authorizationRequest.getAdditionalParameters());

    parameters.put("prompt", "select_account");

    return OAuth2AuthorizationRequest.from(authorizationRequest)
        .additionalParameters(parameters)
        .build();
  }
}
