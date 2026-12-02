### 1. Overview

Mục đích của luồng là hiển thị thông tin User Profile.

### 2. Main Flow

1. Người dùng click vào avatar và chọn Profile.
2. Hệ thống hiển thị trang Profile.
3. Server Component tải thông tin người dùng thông qua API
   GET /api/v1/users/me đã được triển khai trong Authentication.
4. Hiển thị thông tin người dùng lên Profile Page.

### 3. Alternative Flows

- Access Token hết hạn hoặc không hợp lệ.
- Tài khoản bị vô hiệu hóa.
- Server xảy ra lỗi.

### 4. Task List

| Task ID | Task                        | Status | Commit |
| ------- | --------------------------- | ------ | ------ |
| PRO-T01 | Implement User Profile Page |        |        |
