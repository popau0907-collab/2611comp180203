/* Trang chủ */
boot(()=>{const P=products();
const tiles=[["nam","ao","Áo nam"],["nu","ao","Áo nữ"],["nam","quan","Quần nam"],["nu","quan","Quần nữ"]];
const feat=[...P.filter(p=>p.gender==="nam").slice(0,4),...P.filter(p=>p.gender==="nu").slice(0,4)];
document.getElementById("app").innerHTML=`
<section class="hero"><div><h1>Mặc gọn,<br>đi xa hơn.</h1><p>Áo và quần nam nữ cắt may cho nhịp sống thành phố. Chọn size, chọn màu, đặt hàng trong vài bước.</p><a class="btn" href="${url("shop")}">Xem cửa hàng</a> <a class="btn ghost" href="${url("login")}">Tạo tài khoản</a></div>
<div class="trio">${photo("aonam8.webp","Hoodie đen")}${photo("aobb1.webp","Áo thun trắng")}${photo("quannam6.webp","Quần kaki be")}</div></section>
<section class="cats">${tiles.map(([g,c,l])=>`<a class="cat" href="${url("shop",`g=${g}&c=${c}`)}"><b>${l}</b><span>${P.filter(p=>p.gender===g&&p.cat===c).length} sản phẩm</span></a>`).join("")}</section>
<div class="sec-h"><h2>Nổi bật</h2><a href="${url("shop")}">Xem tất cả ${P.length} sản phẩm</a></div>
<div class="grid" style="margin-bottom:56px">${feat.map(card).join("")}</div>
<section class="cta"><div><h2>Bạn thấy Urban Style thế nào?</h2><p>Góp ý về sản phẩm, giao diện hay cách mua hàng để chúng mình làm tốt hơn.</p></div><a class="btn" href="${url("feedback")}">Gửi góp ý</a></section>`});
