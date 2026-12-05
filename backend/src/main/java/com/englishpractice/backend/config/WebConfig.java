package com.englishpractice.backend.config;

import java.nio.file.Paths;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebConfig implements WebMvcConfigurer {

  @Value("${app.upload.avatar-dir}")
  private String avatarUploadDir;

  @Override
  public void addResourceHandlers(ResourceHandlerRegistry registry) {
    String location = Paths.get(avatarUploadDir).toAbsolutePath().normalize().toUri().toString();

    registry.addResourceHandler("/uploads/avatars/**").addResourceLocations(location);
  }
}
