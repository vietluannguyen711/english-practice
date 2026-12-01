### **1. Overview**

Mục đích của luồng là cấp phát Access Token mới khi Access Token hiện tại hết hạn, giúp người dùng tiếp tục sử dụng ứng dụng mà không cần đăng nhập lại nếu Refresh Token còn hợp lệ.

### **2. Main Flow**

1. Người dùng gửi request đến API yêu cầu xác thực.
2. Backend kiểm tra Access Token. Nếu hợp lệ, xử lý request bình thường.
3. Nếu Access Token hết hạn, Backend trả về 401.
4. Frontend nhận kết quả 401 và gọi Refresh Token API thông qua Server Action. Refresh Token được gửi qua HttpOnly Cookie.
5. Backend xác minh Refresh Token và trạng thái User.
6. Nếu hợp lệ, Backend tạo Access Token mới và trả về thông qua HttpOnly Cookie.
7. Frontend gửi lại request ban đầu đúng một lần.

### **3. Alternative Flow**

- Refresh Token hết hạn hoặc không hợp lệ → Backend trả 401, Server Action xóa cả hai cookies và trả về trạng thái chưa đăng nhập.
- Refresh thất bại do lỗi hệ thống hoặc lỗi mạng → Giữ nguyên cookies và trả về lỗi hệ thống.
- Nhiều request cùng nhận 401 trong một tab → Chỉ thực hiện một lần refresh tại một thời điểm. Các request còn lại chờ kết quả và retry sau khi refresh thành công.

### **4. Task List**

Giữ bảng Task như hiện tại:

| Task ID  | Task                             | Scope                                                                         | Status | Commit Hash |
| -------- | -------------------------------- | ----------------------------------------------------------------------------- | ------ | ----------- |
| AUTH-T23 | Refresh Token Service            | Validate Refresh Token, kiểm tra User, tạo Access Token mới                   |        |             |
| AUTH-T24 | Refresh Token API                | Endpoint, nhận Refresh Token Cookie, trả Access Token mới qua HttpOnly Cookie |        |             |
| AUTH-T25 | Implement refreshAccessToken()   | Gọi Refresh API, cập nhật hoặc xóa cookies theo kết quả                       |        |             |
| AUTH-T26 | Implement authenticatedAction.ts | Single-flight refresh và retry Action tối đa một lần                          |        |             |
| AUTH-T27 | Update getCurrentUser()          | Sử dụng authenticatedAction helper                                            |        |             |
