# Realtime CRM Database Analysis

## 1. Mục tiêu thiết kế

Database của dự án Realtime CRM được thiết kế để phục vụ đồng thời nhiều luồng nghiệp vụ:

- quản lý khách hàng và hội thoại hỗ trợ
- nhắn tin realtime giữa staff và customer
- phân quyền người dùng theo role
- theo dõi phân công cuộc hội thoại
- lưu thông báo hệ thống
- ghi nhận webhook sự kiện ngoài hệ thống
- audit log phục vụ truy vết và bảo mật

Thiết kế hiện tại bám sát cấu trúc trong [prisma/schema.prisma](../prisma/schema.prisma) và dữ liệu mẫu trong [Database/init.sql](../Database/init.sql), [Database/sample_data.sql](../Database/sample_data.sql).

---

## 2. Tổng quan kiến trúc dữ liệu

### 2.1 Các miền dữ liệu chính

| Miền | Bảng chính | Vai trò |
| --- | --- | --- |
| Identity | `users`, `roles`, `user_roles` | Quản lý tài khoản, phân quyền và trạng thái đăng nhập |
| CRM | `customers`, `assignments` | Lưu khách hàng, lịch sử phân công cuộc hội thoại |
| Chat | `conversations`, `conversation_members`, `messages`, `attachments` | Quản lý hội thoại, thành viên phòng chat, nội dung tin nhắn và file đính kèm |
| System | `notifications`, `webhook_events`, `activity_logs` | Thông báo, webhook idempotency, audit log |

### 2.2 Tư duy thiết kế

Database ưu tiên các mục tiêu sau:

- dữ liệu chuẩn hóa rõ ràng, dễ mở rộng
- truy vấn inbox và lịch sử tin nhắn nhanh
- có thể kiểm soát quyền truy cập realtime theo conversation member
- hỗ trợ lưu lịch sử phân công thay vì chỉ lưu trạng thái hiện tại
- có audit trail cho các hành động quan trọng
- đủ linh hoạt để phát triển tiếp thành hệ thống CRM thực thụ

---

## 3. Sơ đồ quan hệ tổng quát

```mermaid
erDiagram
	USERS ||--o{ USER_ROLES : has
	ROLES ||--o{ USER_ROLES : assigned

	USERS ||--o{ CUSTOMERS : creates_updates
	USERS ||--o{ CONVERSATIONS : assigned_staff
	USERS ||--o{ CONVERSATION_MEMBERS : joins
	USERS ||--o{ MESSAGES : sends
	USERS ||--o{ NOTIFICATIONS : receives
	USERS ||--o{ ATTACHMENTS : uploads
	USERS ||--o{ ASSIGNMENTS : assigns_by
	USERS ||--o{ ASSIGNMENTS : assigns_to
	USERS ||--o{ ACTIVITY_LOGS : acts

	CUSTOMERS ||--o{ CONVERSATIONS : owns
	CUSTOMERS ||--o{ MESSAGES : sends_as_customer

	CONVERSATIONS ||--o{ CONVERSATION_MEMBERS : contains
	CONVERSATIONS ||--o{ MESSAGES : contains
	CONVERSATIONS ||--o{ ASSIGNMENTS : history

	MESSAGES ||--o{ ATTACHMENTS : contains
```

Sơ đồ trên cho thấy `conversations` là trung tâm của luồng chat, còn `users` là trung tâm của identity, phân công, notification và audit.

---

## 4. Phân tích từng nhóm bảng

### 4.1 Identity Domain

#### `roles`

Bảng `roles` lưu định nghĩa vai trò hệ thống.

Các cột chính:

- `role_name`: tên hiển thị của vai trò
- `role_code`: mã định danh duy nhất, ví dụ `ADMIN`, `STAFF`, `CUSTOMER`
- `description`: mô tả nghiệp vụ
- `created_at`, `updated_at`: theo dõi vòng đời bản ghi

Vai trò này được seed sẵn trong [Database/sample_data.sql](../Database/sample_data.sql) gồm:

- Administrator
- Staff
- Customer

#### `users`

Bảng `users` là tài khoản trung tâm của hệ thống.

Các cột đáng chú ý:

- `email`: duy nhất
- `password_hash`: chỉ lưu hash, không lưu mật khẩu gốc
- `full_name`: họ tên
- `avatar_url`: ảnh đại diện tùy chọn
- `status`: trạng thái tài khoản, dùng enum `user_status_enum`
- `last_login_at`: lần đăng nhập gần nhất
- `deleted_at`: hỗ trợ soft delete nếu cần mở rộng về sau

Chỉ mục quan trọng:

- `idx_users_status` để lọc tài khoản theo trạng thái
- `idx_users_created_at` để sắp xếp hoặc phân trang người dùng mới

#### `user_roles`

Bảng trung gian nhiều-nhiều giữa `users` và `roles`.

Mục đích:

- một user có thể mang nhiều role
- một role có thể gán cho nhiều user
- đảm bảo uniqueness bằng `UNIQUE(user_id, role_id)`

Đây là nền tảng để triển khai RBAC linh hoạt.

---

### 4.2 CRM Domain

#### `customers`

Bảng `customers` lưu dữ liệu khách hàng hoặc lead.

Các cột chính:

- `full_name`: tên khách hàng
- `email`, `phone_number`: đều unique nhưng vẫn cho phép null
- `company_name`: công ty hoặc tổ chức liên quan
- `notes`: ghi chú nội bộ
- `status`: trạng thái lead/customer theo enum `customer_status_enum`
- `created_by`, `updated_by`: người thao tác dữ liệu
- `deleted_at`: hỗ trợ soft delete

Tác dụng nghiệp vụ:

- quản lý lead trước khi chuyển thành khách hàng chính thức
- hỗ trợ staff theo dõi lịch sử cập nhật và nguồn tạo dữ liệu

Chỉ mục:

- `idx_customers_full_name`
- `idx_customers_email`
- `idx_customers_phone_number`
- `idx_customers_status`

#### `assignments`

Bảng `assignments` lưu lịch sử phân công conversation cho staff.

Thiết kế này tách khỏi `conversations.assigned_staff_id` để phân biệt:

- trạng thái hiện tại của conversation
- lịch sử ai được giao, giao khi nào, bởi ai

Các cột đáng chú ý:

- `conversation_id`: cuộc hội thoại được phân công
- `assigned_to_user_id`: staff nhận việc
- `assigned_by_user_id`: người tạo phân công
- `assigned_at`: thời điểm phân công
- `unassigned_at`: thời điểm kết thúc phân công nếu có
- `notes`: ghi chú đi kèm

---

### 4.3 Chat Domain

#### `conversations`

Bảng `conversations` là root entity của toàn bộ luồng chat.

Các cột chính:

- `customer_id`: khách hàng sở hữu conversation
- `title`: tiêu đề hội thoại
- `status`: trạng thái hội thoại theo enum `conversation_status_enum`
- `assigned_staff_id`: staff đang được gán hiện tại
- `last_message_at`: phục vụ inbox và sắp xếp hội thoại gần nhất
- `closed_at`: thời điểm đóng conversation

Chỉ mục:

- `idx_conversations_customer_id`
- `idx_conversations_status`
- `idx_conversations_assigned_staff_id`
- `idx_conversations_last_message_at`

Đây là bảng quan trọng nhất cho màn hình inbox, filter theo status, và realtime update danh sách hội thoại.

#### `conversation_members`

Bảng `conversation_members` xác định ai được tham gia một conversation.

Vai trò nghiệp vụ:

- kiểm tra quyền join websocket room
- xác thực ai được xem message history
- hỗ trợ fan-out realtime đúng đối tượng

Ràng buộc `UNIQUE(conversation_id, user_id)` ngăn trùng member.

#### `messages`

Bảng `messages` lưu toàn bộ nội dung hội thoại.

Các cột chính:

- `conversation_id`: tin nhắn thuộc conversation nào
- `sender_user_id`: staff gửi tin nhắn, nếu có
- `sender_customer_id`: customer gửi tin nhắn, nếu có
- `message_type`: loại tin nhắn `TEXT`, `FILE`, hoặc `SYSTEM`
- `content`: nội dung chính
- `is_edited`: đánh dấu đã chỉnh sửa
- `sent_at`: mốc thời gian hiển thị trong chat

Thiết kế này hỗ trợ nhiều kiểu gửi:

- customer gửi message trực tiếp
- staff trả lời customer
- system tạo message trạng thái, ví dụ đóng hội thoại

Chỉ mục cực kỳ quan trọng cho realtime:

- `idx_messages_conversation_sent_at` để lấy lịch sử theo từng conversation với thứ tự mới nhất trước
- `idx_messages_sent_at` cho truy vấn tổng hợp hoặc timeline
- `idx_messages_conversation_id` cho join cơ bản
- `idx_messages_sender_user_id` cho thống kê hoặc lọc theo staff

#### `attachments`

Bảng `attachments` lưu metadata file đính kèm của message.

Các cột chính:

- `message_id`: file thuộc về tin nhắn nào
- `file_name`: tên file đã chuẩn hóa trong storage
- `original_file_name`: tên file gốc người dùng upload
- `mime_type`: kiểu MIME
- `file_size`: dung lượng file
- `storage_path`: đường dẫn lưu trữ thực tế
- `uploaded_by`: người upload

Thiết kế này tách metadata khỏi blob/file thật, phù hợp với lưu trữ object storage hoặc file server.

---

### 4.4 System Domain

#### `notifications`

Bảng `notifications` lưu thông báo cho từng user.

Các loại thông báo hiện có theo enum `notification_type_enum`:

- `NEW_MESSAGE`
- `ASSIGNMENT`
- `SYSTEM`

Các cột chính:

- `user_id`: người nhận notification
- `title`: tiêu đề ngắn
- `content`: nội dung chi tiết
- `is_read`: trạng thái đã đọc
- `read_at`: thời điểm đọc
- `created_at`: thời điểm tạo

Chỉ mục `idx_notifications_user_read` rất phù hợp cho màn hình notification center, nơi cần lọc thông báo chưa đọc theo user.

#### `webhook_events`

Bảng `webhook_events` phục vụ nhận và xử lý sự kiện từ hệ thống ngoài.

Các cột chính:

- `event_id`: khóa idempotency, unique
- `event_type`: loại sự kiện
- `payload`: lưu JSON gốc của request
- `status`: trạng thái xử lý theo enum `webhook_status_enum`
- `error_message`: thông tin lỗi nếu thất bại
- `received_at`: thời điểm nhận
- `processed_at`: thời điểm xử lý xong

Thiết kế này đáp ứng các yêu cầu:

- chống xử lý trùng webhook
- debug lại payload lỗi
- theo dõi retry và trạng thái xử lý

#### `activity_logs`

Bảng `activity_logs` là audit log tổng quát.

Các cột chính:

- `actor_user_id`: ai thực hiện hành động
- `action`: tên action nghiệp vụ
- `entity_type`: loại entity bị tác động
- `entity_id`: id entity đó
- `old_values`, `new_values`: lưu JSON trước và sau
- `ip_address`, `user_agent`: thông tin truy vết

Bảng này rất hữu ích khi cần:

- điều tra lỗi nghiệp vụ
- theo dõi hành động nhạy cảm
- xây dựng lịch sử thay đổi dữ liệu

---

## 5. Các enum nghiệp vụ

### 5.1 `user_status_enum`

- `ACTIVE`
- `INACTIVE`
- `SUSPENDED`

### 5.2 `customer_status_enum`

- `LEAD`
- `ACTIVE`
- `INACTIVE`

### 5.3 `conversation_status_enum`

- `OPEN`
- `ASSIGNED`
- `PENDING`
- `CLOSED`

### 5.4 `message_type_enum`

- `TEXT`
- `FILE`
- `SYSTEM`

### 5.5 `notification_type_enum`

- `NEW_MESSAGE`
- `ASSIGNMENT`
- `SYSTEM`

### 5.6 `webhook_status_enum`

- `PENDING`
- `PROCESSED`
- `FAILED`

Enums được dùng đúng chỗ giúp dữ liệu nhất quán và giảm lỗi nhập sai trạng thái.

---

## 6. Quan hệ và ràng buộc quan trọng

| Quan hệ | Kiểu | Ý nghĩa |
| --- | --- | --- |
| `users` - `roles` | many-to-many qua `user_roles` | Một user có thể có nhiều vai trò |
| `customers` - `conversations` | one-to-many | Một khách hàng có thể có nhiều hội thoại |
| `conversations` - `messages` | one-to-many | Một hội thoại chứa nhiều message |
| `conversations` - `conversation_members` | one-to-many | Danh sách thành viên được phép truy cập |
| `messages` - `attachments` | one-to-many | Một message có thể có nhiều file |
| `users` - `notifications` | one-to-many | Một user nhận nhiều thông báo |
| `users` - `activity_logs` | one-to-many | Một user tạo nhiều log |
| `conversations` - `assignments` | one-to-many | Một conversation có lịch sử phân công |

Ràng buộc `ON DELETE` được chọn theo ngữ nghĩa dữ liệu:

- `CASCADE` khi bản ghi con không còn ý nghĩa nếu bản ghi cha bị xóa
- `SET NULL` khi cần giữ lại lịch sử nhưng bỏ liên kết trực tiếp

---

## 7. Chỉ mục và hiệu năng truy vấn

### 7.1 Mục tiêu tối ưu

Thiết kế index tập trung vào 4 nhóm truy vấn chính:

- inbox conversation theo staff hoặc customer
- lịch sử message theo conversation và thời gian
- notification chưa đọc theo user
- audit / webhook / dashboard thống kê gần nhất

### 7.2 Các index đáng chú ý

| Bảng | Index | Lý do |
| --- | --- | --- |
| `conversations` | `(last_message_at DESC)` | Sắp xếp inbox mới nhất trước |
| `messages` | `(conversation_id, sent_at DESC)` | Lấy history chat theo phòng rất nhanh |
| `notifications` | `(user_id, is_read)` | Lọc unread notification theo user |
| `webhook_events` | `(status)` và `(received_at DESC)` | Quản lý hàng đợi xử lý webhook |
| `activity_logs` | `(entity_type, entity_id)` | Tra cứu lịch sử theo object |

### 7.3 Nhận xét hiệu năng

Thiết kế hiện tại phù hợp với tải truy vấn phổ biến của CRM realtime:

- danh sách hội thoại gần nhất
- load thêm lịch sử tin nhắn theo cursor hoặc pagination
- đếm notification chưa đọc
- truy vết những hành động gần đây

Nếu lượng message tăng rất lớn, có thể cân nhắc thêm chiến lược partition theo thời gian cho `messages` hoặc `activity_logs` trong giai đoạn mở rộng sau.

---

## 8. Luồng realtime nghiệp vụ

### 8.1 Luồng join phòng chat

1. User hoặc staff kết nối websocket.
2. Hệ thống kiểm tra `conversation_members`.
3. Nếu hợp lệ, client được join vào room của conversation.
4. Event message mới được broadcast tới đúng member.

### 8.2 Luồng gửi tin nhắn

1. Kiểm tra quyền gửi.
2. Tạo bản ghi trong `messages`.
3. Cập nhật `conversations.last_message_at`.
4. Có thể cập nhật `conversations.status` nếu conversation đang mở hoặc đang pending.
5. Tạo `notifications` cho các user liên quan.

### 8.3 Luồng phân công

1. Staff hoặc admin gán conversation cho staff khác.
2. Cập nhật `conversations.assigned_staff_id`.
3. Ghi lịch sử vào `assignments`.
4. Tạo notification dạng `ASSIGNMENT`.
5. Ghi audit log trong `activity_logs`.

### 8.4 Luồng webhook

1. Hệ thống ngoài gửi webhook.
2. Kiểm tra `event_id` để đảm bảo idempotency.
3. Lưu payload gốc vào `webhook_events`.
4. Xử lý nghiệp vụ và cập nhật status `PROCESSED` hoặc `FAILED`.

---

## 9. Đối chiếu với dữ liệu mẫu

[Database/sample_data.sql](../Database/sample_data.sql) đã seed sẵn đầy đủ các nhóm dữ liệu để test end-to-end:

- 3 roles: admin, staff, customer
- 3 users mẫu
- nhiều customers với trạng thái khác nhau
- 4 conversations ở các trạng thái `ASSIGNED`, `OPEN`, `PENDING`, `CLOSED`
- conversation members để kiểm tra realtime room access
- messages từ cả customer và staff
- assignments để kiểm tra lịch sử phân công
- notifications đã đọc và chưa đọc
- webhook events trạng thái `PROCESSED` và `FAILED`
- attachments và activity logs

Seed data này giúp kiểm thử nhanh các module:

- auth
- inbox
- message history
- assignment flow
- notification center
- webhook processing

---

## 10. Bảo mật và tính toàn vẹn dữ liệu

### 10.1 UUID primary key

Tất cả bảng chính đều dùng UUID:

- an toàn hơn khi public API
- giảm rủi ro đoán id tuần tự
- thuận lợi cho hệ thống phân tán

### 10.2 Password hash

Trường `password_hash` tách biệt khỏi các dữ liệu profile.

Điều này đảm bảo:

- không lộ mật khẩu gốc
- dễ thay thế thuật toán hash sau này

### 10.3 FK và cascade

Foreign key được khai báo đầy đủ để giữ toàn vẹn dữ liệu.

Việc dùng `CASCADE` và `SET NULL` được áp dụng có chủ đích, tránh xóa nhầm dữ liệu cần audit hoặc dữ liệu lịch sử.

### 10.4 Audit log

`activity_logs` cung cấp lớp theo dõi quan trọng cho các hành động nhạy cảm như:

- tạo customer
- đổi assignment
- thay đổi trạng thái conversation

---

## 11. Điểm mạnh của thiết kế hiện tại

- tách rõ identity, CRM, chat và system domain
- hỗ trợ realtime chat đúng trọng tâm
- có lịch sử phân công riêng biệt với trạng thái hiện tại
- index được đặt theo đúng mẫu truy vấn chính
- có webhook log và audit log để dễ debug
- seed data đủ phong phú để kiểm thử các luồng chính

---

## 12. Gợi ý mở rộng trong tương lai

Nếu dự án tiếp tục phát triển, có thể cân nhắc thêm:

- `message_reads` để theo dõi trạng thái đã đọc theo từng user
- `conversation_labels` để gắn tag cho hội thoại
- `customer_tags` hoặc `segments` để phân loại khách hàng
- `files` hoặc `media_objects` nếu muốn quản lý attachment tập trung hơn
- `notification_preferences` để cá nhân hóa thông báo
- `webhook_deliveries` nếu cần lưu từng lần retry riêng biệt
- partition cho bảng `messages` khi dữ liệu tăng mạnh

---

## 13. Kết luận

Thiết kế database của Realtime CRM đã đi đúng hướng cho một hệ thống hỗ trợ khách hàng realtime:

- mô hình hóa tốt các domain nghiệp vụ chính
- đủ linh hoạt cho chat, phân công, thông báo và webhook
- có nền tảng để mở rộng RBAC và audit
- tối ưu hợp lý cho các truy vấn quan trọng của inbox và message history

Tổng thể, đây là một schema nền tảng tốt để xây dựng backend CRM có realtime, bảo mật và khả năng mở rộng về sau.