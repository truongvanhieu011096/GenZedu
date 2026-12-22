# GenZ Edu

Hệ sinh thái học tập và sáng tạo dành cho học sinh từ lớp 1 đến lớp 12.

## Hiện trạng

Đã khởi tạo giao diện nền tảng gồm:
- Trang giới thiệu GenZ Edu.
- Bốn không gian: Học viện GenZ, Đấu trường GenZ, Blog GenZ và Thư phòng GenZ.
- Hộp thoại đăng nhập responsive, có hiện/ẩn mật khẩu.
- Điều hướng tương thích màn hình máy tính và điện thoại.

**Lưu ý:** Form đăng nhập hiện mới là giao diện. Chưa kết nối Supabase Auth và chưa xác thực tài khoản. Không nhập mật khẩu thật vào bản giao diện này cho đến khi hoàn tất cấu hình xác thực.

## Công nghệ

- HTML5
- CSS3
- JavaScript thuần
- Dự kiến: Supabase Auth/Database và Vercel

## Chạy thử

Mở `index.html` bằng trình duyệt hoặc triển khai repository lên Vercel sau khi cấu hình dự án.

## Cấu trúc

```
.
├── index.html
├── assets/
│   ├── css/style.css
│   └── js/app.js
└── README.md
```

## Lộ trình tiếp theo

1. Hoàn thiện thiết kế và trải nghiệm trang chủ/đăng nhập.
2. Xác nhận phương án Supabase và tích hợp xác thực an toàn.
3. Xây dựng dashboard sau đăng nhập và phân quyền.
4. Phát triển từng không gian chức năng.
5. Kiểm thử và triển khai Vercel.
