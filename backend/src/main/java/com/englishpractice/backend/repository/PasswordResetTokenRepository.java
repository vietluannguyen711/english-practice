package com.englishpractice.backend.repository;

import com.englishpractice.backend.entity.PasswordResetToken;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface PasswordResetTokenRepository extends JpaRepository<PasswordResetToken, UUID> {
  // Tìm kiếm bằng JPQL JOIN FETCH để lấy luôn thông tin User tối ưu trong 1 câu
  // lệnh
  @Query(
      "SELECT t FROM PasswordResetToken t JOIN FETCH t.user WHERE t.token = :token AND t.used = false")
  Optional<PasswordResetToken> findActiveTokenWithUser(@Param("token") String token);
}
