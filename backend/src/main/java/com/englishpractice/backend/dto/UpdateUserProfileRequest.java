package com.englishpractice.backend.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDate;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UpdateUserProfileRequest {
  @NotBlank(message = "Tên không được để trống")
  private String firstName;

  @NotBlank(message = "Họ không được để trống")
  private String lastName;

  @NotNull(message = "Ngày sinh không được để trống")
  private LocalDate dateOfBirth;
}
