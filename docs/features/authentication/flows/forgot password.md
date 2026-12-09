### **1. Overview**

Mục đích của luồng là cho phép người dùng khôi phục lại mật khẩu bị quên.

### **2. Main Flow**

1. Người dùng click vào link Quên mật khẩu?.
2. Người dùng nhập email tại Forgot Password.
3. Backend tạo token đặt lại mật khẩu và gửi email chứa link.
4. Người dùng mở link và nhập mật khẩu mới.
5. Backend xác thực token, cập nhật password và vô hiệu hóa token.
6. Người dùng đăng nhập lại bằng mật khẩu mới.

### **3. Alternative Flows**

| Trường hợp                         | Xử lý                                                  |
| ---------------------------------- | ------------------------------------------------------ |
| Email không tồn tại                | Vẫn hiển thị thông báo đã gửi email nếu địa chỉ hợp lệ |
| Tài khoản bị vô hiệu hóa           | Không cho phép reset password                          |
| Server xảy ra lỗi                  | Hiển thị thông báo lỗi phù hợp                         |
| Token hết hạn                      | Yêu cầu người dùng gửi lại yêu cầu Forgot Password     |
| Token không hợp lệ hoặc đã sử dụng | Từ chối reset password                                 |

Một điểm quan trọng: không tiết lộ email có tồn tại trong hệ thống hay không để tránh dò tìm tài khoản.

### **4. Bổ sung quy tắc nghiệp vụ

- Reset token chỉ sử dụng được một lần.
- Reset token có thời hạn.
- Sau khi reset thành công, token phải bị vô hiệu hóa.
- Tài khoản OAuth-only có password = null vẫn có thể sử dụng Forgot Password để thiết lập mật khẩu nếu xác minh được quyền sở hữu email.

### **5. Task List**

Giữ bảng Task như hiện tại:

Task ID Task Nội dung
AUTH-T28 Forgot Password UI Trang nhập email yêu cầu reset
AUTH-T29 Reset Password Controller API yêu cầu reset và API xác nhận mật khẩu mới
AUTH-T30 Reset Password Service Tạo token, xác thực token, cập nhật password và gửi email
AUTH-T31 Reset Password UI Trang nhập mật khẩu mới
