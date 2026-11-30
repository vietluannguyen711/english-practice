package com.englishpractice.backend.repository;

import com.englishpractice.backend.entity.UserOauthProvider;
import com.englishpractice.backend.enums.SocialProvider;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserOauthProviderRepository extends JpaRepository<UserOauthProvider, UUID> {
  boolean existsByProviderAndProviderId(SocialProvider provider, String providerId);

  Optional<UserOauthProvider> findByProviderAndProviderId(
      SocialProvider provider, String providerId);
}
