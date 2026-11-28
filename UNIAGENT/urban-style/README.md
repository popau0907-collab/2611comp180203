# Urban Style – Website bán quần áo nam nữ

Đồ án cuối kỳ môn Thiết kế Web (COMP1802), Trường ĐH Sư phạm TP.HCM.

## Cấu trúc thư mục
```
index.html          Trang chủ
pages/              shop, product, cart, orders, login, admin-add, admin-list, admin-orders
css/common.css      CSS dùng chung (biến màu, header, footer, nút, lưới sản phẩm)
css/<trang>.css     CSS riêng từng nhóm trang
js/products-data.js Dữ liệu sản phẩm (sửa tên, giá, màu, ảnh ở đây)
js/common.js        Local Storage, đăng nhập, header/footer
js/<trang>.js       Mã xử lý riêng từng trang
images/             Biểu tượng (favicon)
images/products/    Ảnh sản phẩm thật
```

## Chạy thử
Mở `index.html` bằng trình duyệt (hoặc dùng Live Server trong VS Code).
Tài khoản quản trị: `admin@urbanstyle.vn` / `admin123`.

## Triển khai GitHub Pages
Đẩy toàn bộ thư mục lên một repo GitHub, vào Settings → Pages, chọn nhánh `main` và thư mục gốc.

## Lưu ý
Dữ liệu (sản phẩm, tài khoản, giỏ hàng, đơn hàng) đang lưu trong Local Storage của trình duyệt.
Để dùng chung giữa nhiều người, thay các hàm `S.get`/`S.set` trong `js/common.js` bằng Firebase.

## Thêm ảnh sản phẩm
1. Chép ảnh vào `images/products/` (đặt tên không dấu, ví dụ `ao-thun-den.jpg`).
2. Mở `js/products-data.js`, ở sản phẩm tương ứng ghi tên file theo từng màu:
   `images:{ "Đen":"ao-thun-den.jpg", "Trắng":"ao-thun-trang.jpg" }`
3. Tăng `PRODUCT_DATA_VERSION` lên 1 rồi tải lại trang.
Màu nào chưa có ảnh sẽ tự hiện hình vẽ. Sản phẩm đăng qua trang Admin có thể chọn ảnh ngay trong biểu mẫu.
