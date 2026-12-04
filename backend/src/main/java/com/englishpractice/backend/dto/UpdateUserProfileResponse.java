package com.englishpractice.backend.dto;

import java.time.LocalDate;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
@Builder
public class UpdateUserProfileResponse {

  private String firstName;

  private String lastName;

  private LocalDate dateOfBirth;
}
