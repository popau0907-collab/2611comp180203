/* Trang giới thiệu */
const TEAM=["Bùi Nguyễn Hà Anh","Lưu Thị Phúc Quí","Trần Ngọc Bảo Trân","Lê Đoan Trang","Nguyễn Ngọc Minh Thư"];
boot(()=>{const P=products();
document.getElementById("app").innerHTML=`<section class="ahero"><h1>Mặc đẹp không cần phức tạp.</h1><p>Urban Style là cửa hàng quần áo nam nữ dành cho người trẻ thành phố. Chúng mình chọn những thiết kế gọn gàng, dễ phối, chất vải thoải mái để bạn mặc từ sáng đến tối mà vẫn tự tin.</p></section>
<section class="stats">${[[P.length,"sản phẩm"],[Object.keys(COLORS).length,"màu sắc"],[SIZES.length,"size từ S đến XL"],[TEAM.length,"thành viên thực hiện"]].map(([n,l])=>`<div class="stat"><b data-count="${n}">0</b><span>${l}</span></div>`).join("")}</section>
<div class="sec-h"><h2>Điều chúng mình hướng tới</h2></div>
<section class="vals">${[["🧵","Tối giản","Form dáng gọn, màu cơ bản, dễ mix với đồ bạn đã có."],["📏","Vừa vặn","Bảng hướng dẫn chọn size trên từng sản phẩm, bớt lo đặt sai."],["🤝","Dễ mua","Đặt hàng vài bước, thanh toán khi nhận hàng, góp ý luôn được lắng nghe."]].map(([i,t,d])=>`<div class="feat"><div class="ic">${i}</div><h3>${t}</h3><p>${d}</p></div>`).join("")}</section>
<div class="sec-h"><h2>Nhóm thực hiện</h2></div>
<p style="color:var(--mute);margin:-8px 0 0">Đồ án cuối kỳ môn Thiết kế Web (COMP1802), Khoa Công nghệ thông tin, Trường Đại học Sư phạm TP. Hồ Chí Minh.</p>
<section class="team">${TEAM.map(n=>`<div class="member"><div class="av">${esc(n.split(" ").pop()[0])}</div><b>${esc(n)}</b></div>`).join("")}</section>
<div class="sec-h"><h2>Câu hỏi thường gặp</h2></div>
<section class="faq">${[["Làm sao để chọn đúng size?","Mở trang sản phẩm và xem bảng hướng dẫn chọn size, đối chiếu với số đo của bạn."],["Tôi có cần tài khoản để đặt hàng không?","Có. Bạn cần đăng ký và đăng nhập để dùng giỏ hàng và theo dõi đơn ở mục Đơn hàng."],["Thanh toán như thế nào?","Hiện tại cửa hàng áp dụng thanh toán khi nhận hàng (COD)."],["Tôi muốn đổi mật khẩu thì làm ở đâu?","Đăng nhập, bấm tên của bạn trên thanh menu để vào trang Tài khoản, chọn Đổi mật khẩu."],["Tôi muốn gửi ý kiến hoặc hỏi thêm?","Bạn có thể dùng trang Góp ý để đánh giá, hoặc trang Liên hệ để gửi câu hỏi trực tiếp."]].map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join("")}</section>
<section class="cta"><div><h2>Sẵn sàng thử một món mới?</h2><p>Xem toàn bộ áo và quần nam nữ trong cửa hàng.</p></div><a class="btn" href="${url("shop")}">Xem cửa hàng</a></section>`});
