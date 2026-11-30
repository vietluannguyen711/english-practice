Login with Google/Facebook

1. Overview
   Mục đích của luồng là cho phép người dùng đăng nhập vào hệ thống bằng tài khoản Google hoặc Facebook thông qua OAuth2 Authorization Code flow.

Backend sử dụng Spring Security OAuth2 Client để xử lý quá trình xác thực với Provider. Sau khi xác thực thành công, hệ thống xác định User tương ứng, tạo Access Token và Refresh Token, thiết lập HttpOnly Cookie và chuyển người dùng về Frontend. 2. Main Flow
Luồng đăng nhập thành công:

1. Người dùng truy cập trang Login.
2. Người dùng chọn đăng nhập bằng Google hoặc Facebook.
3. Frontend điều hướng người dùng đến OAuth2 authorization endpoint của Backend tương ứng với Provider đã chọn.
4. Backend sử dụng Spring Security OAuth2 Client để redirect người dùng đến trang xác thực của Google hoặc Facebook theo Authorization Code flow.
5. Người dùng đăng nhập bằng tài khoản Google hoặc Facebook và cấp các quyền (scopes) mà ứng dụng yêu cầu.
6. Provider redirect về Backend. Spring Security OAuth2 Client xử lý Authorization Code flow và lấy thông tin người dùng từ Provider.
7. Backend xác định tài khoản người dùng:
   - Nếu định danh Provider (Provider + Provider User ID) đã được liên kết với một User trong hệ thống, sử dụng User đó để đăng nhập.
   - Nếu định danh Provider chưa tồn tại, Backend kiểm tra email nhận được từ Provider:
     - Nếu email đã tồn tại trong DB, từ chối đăng nhập và không tự động liên kết Provider với User hiện tại.
     - Nếu email chưa tồn tại, tạo User mới và lưu liên kết giữa User với định danh Provider.
8. Sau khi xác định được User hợp lệ, Backend tạo Access Token và Refresh Token.
9. Backend thiết lập Access Token và Refresh Token vào HttpOnly Cookie, sau đó redirect người dùng về Frontend.
10. Frontend chuyển hướng người dùng đến Home. Header lấy thông tin User theo Flow User Session hiện tại.
11. Alternative Flows

- Người dùng từ chối cấp quyền hoặc hủy đăng nhập:
  - Quá trình OAuth2 không hoàn tất.
  - Backend không tạo User mới và không cấp JWT.
  - Người dùng được redirect về trang Login với trạng thái đăng nhập thất bại.
- Email đã tồn tại trong hệ thống nhưng chưa liên kết với Provider:
  - Backend từ chối đăng nhập OAuth2.
  - Không tự động liên kết Provider với User hiện tại.
  - Backend không tạo JWT và redirect về trang Login với thông báo email đã được sử dụng.
- Provider không cung cấp email:
  - Backend từ chối đăng nhập vì không có email để xác định và tạo User theo quy tắc hiện tại.
  - Backend không tạo User mới và không cấp JWT.
  - Người dùng được redirect về trang Login với trạng thái đăng nhập thất bại.
- OAuth2 authentication thất bại:
  - Backend không tạo User mới và không cấp JWT.
  - Người dùng được redirect về trang Login với trạng thái đăng nhập thất bại.

4. Post-login Behavior
   Sau khi đăng nhập OAuth2 thành công:

- Người dùng được redirect về Home.
- Header hiển thị thông tin User đã đăng nhập theo Flow User Session.
- Người dùng truy cập được các trang yêu cầu authentication.
- Các request cần xác thực sử dụng Access Token theo cơ chế hiện tại.
- Hành vi Logout và xử lý phiên đăng nhập tiếp tục sử dụng Flow Logout và User Session hiện tại.

5. Task List
   | Task ID  | Task                           | Phạm vi                                                                                                                                                                                                                              | Status | Commit                                   |
   | -------- | ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------ | ---------------------------------------- |
   | AUTH-T20 | Login with Google/Facebook UI  | Tạo button và điều hướng người dùng đến OAuth2 authorization endpoint tương ứng của Backend.                                                                                                                                         | Done   | 99caef588788ce9c35091ef286c1c5ce86c1793d |
   | AUTH-T21 | OAuth2 Client Configuration    | Khai báo dependency và cấu hình OAuth2 Client cho Google/Facebook trong `pom.xml`, `application.yml`, bao gồm thông tin cấu hình cần thiết cho từng Provider.                                                                        | Done   | 821ff97e7b675e06b8b25021aa7d6926daa23a50 |     |     |     |
   | AUTH-T22 | OAuth2 Authentication Handling | Xử lý OAuth2 thành công/thất bại; xác định User theo Provider identity; tạo User và lưu liên kết Provider khi phù hợp; từ chối nếu email đã tồn tại nhưng chưa liên kết; tạo JWT, thiết lập HttpOnly Cookie và redirect về Frontend. | Done   | af0cdf0ad0aa42ae32d980135184c09acb3be9c7 |
