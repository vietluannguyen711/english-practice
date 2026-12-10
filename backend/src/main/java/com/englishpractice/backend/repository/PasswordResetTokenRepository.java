package com.englishpractice.backend.repository;

import com.englishpractice.backend.entity.PasswordResetToken;
import java.time.Instant;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface PasswordResetTokenRepository extends JpaRepository<PasswordResetToken, UUID> {

  @Query(
      """
      SELECT t
      FROM PasswordResetToken t
      JOIN FETCH t.user u
      WHERE t.token = :token
        AND t.used = false
        AND t.expiryDate > :now
        AND u.isActive = true
      """)
  Optional<PasswordResetToken> findActiveTokenWithUser(
      @Param("token") String token, @Param("now") Instant now);
}
