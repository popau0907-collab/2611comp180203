# Urban Style – Website bán quần áo nam nữ

Đồ án cuối kỳ môn Thiết kế Web (COMP1802), Trường ĐH Sư phạm TP.HCM.

## Cấu trúc thư mục
```
index.html            Trang chủ
pages/                shop, product, cart, orders, login, feedback, about, contact, account,
                      admin-add, admin-list, admin-orders, admin-feedback, admin-contact
css/common.css        CSS dùng chung (nền, biến màu, header, nút, lưới sản phẩm)
css/<trang>.css       CSS riêng từng nhóm trang
js/products-data.js   Dữ liệu sản phẩm (sửa tên, giá, màu, ảnh ở đây)
js/common.js          Local Storage, đăng nhập, header/footer, nút đổi nền sáng/tối
js/<trang>.js         Mã xử lý riêng từng trang
images/               Ảnh sản phẩm (webp, khung 4:5) và favicon
```

## Chạy thử
Mở `index.html` bằng trình duyệt (hoặc Live Server trong VS Code).
Tài khoản quản trị: `admin@urbanstyle.vn` / `admin123`.

## Thêm hoặc đổi ảnh sản phẩm
1. Chép ảnh vào `images/` (nên dùng tỉ lệ 4:5, ví dụ 800 x 1000 px).
2. Mở `js/products-data.js`, ở sản phẩm tương ứng ghi tên file theo từng màu:
   `images:{ "Đen":"aonam8.webp", "Xám":"aonam9.webp" }`
3. Tăng `PRODUCT_DATA_VERSION` lên 1 rồi tải lại trang (Ctrl+F5).

## Góp ý của khách
Khách gửi góp ý ở trang **Góp ý** (có chọn số sao). Quản trị viên xem, kể cả email, và xóa ở mục
Quản trị → Góp ý khách hàng. Dữ liệu lưu trong Local Storage của trình duyệt.

## Triển khai GitHub Pages
Đẩy toàn bộ nội dung thư mục lên repo GitHub, vào Settings → Pages, chọn nhánh `main` và thư mục gốc.

## Trang mới
- **Giới thiệu** (`about`): câu chuyện cửa hàng, số liệu đếm động, nhóm thực hiện, hỏi đáp (FAQ).
- **Liên hệ** (`contact`): thông tin cửa hàng và form gửi liên hệ. Sửa địa chỉ, hotline, email ở đầu `js/contact.js`. Quản trị xem ở Quản trị → Liên hệ khách hàng.
- **Tài khoản** (`account`): đổi mật khẩu (kiểm tra mật khẩu cũ, thanh đo độ mạnh) và sửa họ tên, địa chỉ.

## Hiệu ứng động
Nằm cuối `css/common.css` và hàm `fx()` cuối `js/common.js`: hiện dần khi cuộn, đếm số, mờ dần khi chuyển trang, ripple khi bấm nút,
đổ bóng header, nút lên đầu trang, chữ chạy ở trang chủ. Tự tắt nếu máy bật chế độ giảm chuyển động.
