/* Trang chủ */
boot(()=>{const P=products();
const tiles=[["nam","ao","Áo nam"],["nu","ao","Áo nữ"],["nam","quan","Quần nam"],["nu","quan","Quần nữ"]];
const feat=[...P.filter(p=>p.gender==="nam").slice(0,4),...P.filter(p=>p.gender==="nu").slice(0,4)];
document.getElementById("app").innerHTML=`
<section class="hero"><div><h1><span>Mặc gọn,</span><br><span>đi xa hơn.</span></h1><p>Áo và quần nam nữ cắt may cho nhịp sống thành phố. Chọn size, chọn màu, đặt hàng trong vài bước.</p><a class="btn" href="${url("shop")}">Xem cửa hàng</a> <a class="btn ghost" href="${url("login")}">Tạo tài khoản</a></div>
<div class="trio">${photo("aonam8.webp","Hoodie đen")}${photo("aobb1.webp","Áo thun trắng")}${photo("quannam6.webp","Quần kaki be")}</div></section>
<div class="ticker" aria-hidden="true"><div>${[...Array(2)].map(()=>["Thanh toán khi nhận hàng","Chọn size dễ dàng","Hàng mới mỗi tuần","Đổi nền sáng / tối","Áo · Quần · Nam · Nữ"].map(t=>`<span>${t} ✦</span>`).join("")).join("")}</div></div>
<section class="cats">${tiles.map(([g,c,l])=>`<a class="cat" href="${url("shop",`g=${g}&c=${c}`)}"><b>${l}</b><span>${P.filter(p=>p.gender===g&&p.cat===c).length} sản phẩm</span></a>`).join("")}</section>
<div class="sec-h"><h2>Nổi bật</h2><a href="${url("shop")}">Xem tất cả ${P.length} sản phẩm</a></div>
<div class="grid" style="margin-bottom:56px">${feat.map(card).join("")}</div>
<section class="feats">${[["⚡","Đặt hàng nhanh","Chọn màu, chọn size, thêm vào giỏ và đặt hàng chỉ trong vài bước."],["📏","Chọn size dễ","Mỗi sản phẩm có bảng hướng dẫn chọn size để bạn mặc vừa ngay lần đầu."],["💵","Trả tiền khi nhận","Thanh toán khi nhận hàng (COD), kiểm tra rồi mới trả tiền."]].map(([i,t,d])=>`<div class="feat"><div class="ic">${i}</div><h3>${t}</h3><p>${d}</p></div>`).join("")}</section>
<section class="cta"><div><h2>Bạn thấy Urban Style thế nào?</h2><p>Góp ý về sản phẩm, giao diện hay cách mua hàng để chúng mình làm tốt hơn.</p></div><a class="btn" href="${url("feedback")}">Gửi góp ý</a></section>`});
