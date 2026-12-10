package com.englishpractice.backend.exception;

public class InvalidTokenException extends RuntimeException {

  public InvalidTokenException() {
    super("Token hết hạn hoặc không hợp lệ");
  }
}
