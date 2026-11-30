package com.englishpractice.backend.service;

import com.englishpractice.backend.entity.User;
import com.englishpractice.backend.entity.UserOauthProvider;
import com.englishpractice.backend.enums.SocialProvider;
import com.englishpractice.backend.repository.UserOauthProviderRepository;
import com.englishpractice.backend.repository.UserRepository;
import java.util.Optional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class UserOauthProviderService {

  private final UserOauthProviderRepository userOauthProviderRepository;
  private final UserRepository userRepository;

  public boolean existsByProviderAndProviderId(SocialProvider provider, String providerId) {
    return userOauthProviderRepository.existsByProviderAndProviderId(provider, providerId);
  }

  public Optional<UserOauthProvider> findLinkedUser(SocialProvider provider, String providerId) {
    return userOauthProviderRepository.findByProviderAndProviderId(provider, providerId);
  }

  public void createUserOauthProvider(UserOauthProvider userOauthProvider) {
    userOauthProviderRepository.save(userOauthProvider);
  }

  @Transactional
  public User createUserAndLink(User user, UserOauthProvider userOauthProvider) {
    User savedUser = userRepository.save(user);

    userOauthProvider.setUser(savedUser);
    userOauthProviderRepository.save(userOauthProvider);

    return savedUser;
  }
}
