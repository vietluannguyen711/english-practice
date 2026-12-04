# Update Profile

### 1. Overview

Cho phép người dùng cập nhật thông tin cá nhân.

Các trường được phép cập nhật:

- `firstName`
- `lastName`
- `dateOfBirth`
- `avatar`

Không cho phép cập nhật `email` và `role`.

### 2. Main Flow

1. Người dùng truy cập trang User Profile.
2. Người dùng chỉnh sửa thông tin cá nhân và chọn avatar mới (nếu muốn).
3. Người dùng nhấn Save.
4. Frontend gửi request cập nhật Profile đến Backend.
5. Backend validate dữ liệu và cập nhật thông tin người dùng.
6. Nếu có avatar mới, Backend lưu file vào local storage.
7. Backend trả về thông tin Profile mới nhất.
8. Frontend hiển thị thông tin đã cập nhật.

### 3. API Specification

**Update Profile**

| Property       | Value                 |
| -------------- | --------------------- |
| Method         | PUT                   |
| Endpoint       | `/api/v1/users/me`    |
| Authentication | Required              |
| Content-Type   | `multipart/form-data` |

**Request fields**

| Field         | Type | Required |
| ------------- | ---- | -------- |
| `firstName`   | Text | No       |
| `lastName`    | Text | No       |
| `dateOfBirth` | Text | No       |
| `avatar`      | File | No       |

**Avatar rules**

- Supported formats: JPG, JPEG, PNG, WEBP.
- Maximum file size: 5 MB.
- Avatar is optional.
- If no new avatar is uploaded, keep the current avatar.
- Store uploaded files in Backend local storage.

**Response**

Trả về thông tin Profile mới nhất sau khi cập nhật thành công.

### 4. Task List

PRO-T02 User Profile Update API (PUT)
PRO-T03 Update User Profile Action  
PRO-T04 Update Profile UI – thêm nút Edit Profile và modal chỉnh sửa thông tin
PRO-T05 Upload Avatar UI – thêm nút đổi ảnh và modal chọn ảnh
PRO-T06 Upload Avatar API – Backend xử lý upload
PRO-T07 Upload Avatar Action – Frontend gọi API và cập nhật giao diện
