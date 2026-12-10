package com.englishpractice.backend.service;

import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@Slf4j
public class EmailService {

  private final JavaMailSender mailSender;

  @Value("${MAIL_USERNAME}")
  private String fromEmail;

  public void sendResetPasswordEmail(String toEmail, String resetLink) {
    try {
      MimeMessage message = mailSender.createMimeMessage();
      // Sử dụng MimeMessageHelper cấu hình mã hóa UTF-8 để không bị lỗi font tiếng
      // Việt
      MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");

      helper.setTo(toEmail);
      helper.setSubject("[English Practice] Yêu cầu đặt lại mật khẩu tài khoản của bạn");
      helper.setFrom(fromEmail);

      // Xây dựng giao diện HTML cơ bản, sạch sẽ cho Email
      String htmlContent = buildEmailTemplate(resetLink);
      helper.setText(htmlContent, true); // Khai báo true để Spring hiểu đây là nội dung HTML

      mailSender.send(message);
      log.info("Đã gửi thành công email reset password tới: {}", toEmail);
    } catch (MessagingException e) {
      log.error("Lỗi xảy ra khi đóng gói cấu trúc email gửi tới {}: {}", toEmail, e.getMessage());
    } catch (Exception e) {
      log.error("Không thể gửi email tới {}. Nguyên nhân: {}", toEmail, e.getMessage());
    }
  }

  /**
   * Mockup Layout HTML cho Email (Anh có thể tinh chỉnh CSS lại sau cho khớp với giao diện hệ
   * thống)
   */
  private String buildEmailTemplate(String resetLink) {
    return ("<div style=\"font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; rounded-size: 12px;\">"
        + "  <h2 style=\"color: #2563eb; margin-bottom: 20px;\">Khôi phục mật khẩu QuizMaster</h2>"
        + "  <p style=\"font-size: 14px; color: #334155; line-height: 1.5;\">Chào bạn,</p>"
        + "  <p style=\"font-size: 14px; color: #334155; line-height: 1.5;\">Hệ thống nhận được yêu cầu đặt lại mật khẩu cho tài khoản liên kết với email này. Vui lòng bấm vào nút bên dưới để tiến hành đổi mật khẩu mới. Liên kết này sẽ <b>hết hạn sau 15 phút</b>.</p>"
        + "  <div style=\"text-align: center; margin: 30px 0;\">"
        + "    <a href=\""
        + resetLink
        + "\" style=\"background-color: #2563eb; color: white; padding: 12px 24px; text-decoration: none; font-size: 14px; font-weight: bold; border-radius: 8px; display: inline-block;\">Đặt Lại Mật Khẩu</a>"
        + "  </div>"
        + "  <p style=\"font-size: 12px; color: #64748b; line-height: 1.5;\">Nếu nút trên không hoạt động, bạn có thể copy link này dán thẳng vào trình duyệt: <br/>"
        + "  <a href=\""
        + resetLink
        + "\" style=\"color: #2563eb;\">"
        + resetLink
        + "</a></p>"
        + "  <hr style=\"border: 0; border-top: 1px solid #e2e8f0; margin: 20px 0;\" />"
        + "  <p style=\"font-size: 11px; color: #94a3b8;\">Nếu bạn không đưa ra yêu cầu này, vui lòng bỏ qua email bảo mật này.</p>"
        + "</div>");
  }
}
