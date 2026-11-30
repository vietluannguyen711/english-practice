package com.englishpractice.backend.enums;

public enum SocialProvider {
  GOOGLE("Google"),
  FACEBOOK("Facebook");

  private final String displayName;

  SocialProvider(String displayName) {
    this.displayName = displayName;
  }

  public String getDisplayName() {
    return displayName;
  }
}
