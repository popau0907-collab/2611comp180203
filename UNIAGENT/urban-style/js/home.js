/* Trang chủ */
boot(()=>{const P=products();
const tiles=[["nam","ao","Áo nam"],["nu","ao","Áo nữ"],["nam","quan","Quần nam"],["nu","quan","Quần nữ"]];
document.getElementById("app").innerHTML=`
<section class="hero"><div><h1>Mặc gọn,<br>đi xa hơn.</h1><p>Áo và quần nam nữ cắt may cho nhịp sống thành phố. Chọn size, chọn màu, đặt hàng trong vài bước.</p><a class="btn" href="${url("shop")}">Xem cửa hàng</a> <a class="btn ghost" href="${url("login")}">Tạo tài khoản</a></div>
<div class="trio">${art("hoodie","Navy")}${art("tee","Trắng")}${art("pants","Be")}</div></section>
<section class="cats">${tiles.map(([g,c,l])=>`<a class="cat" href="${url("shop",`g=${g}&c=${c}`)}"><b>${l}</b><span>${P.filter(p=>p.gender===g&&p.cat===c).length} sản phẩm</span></a>`).join("")}</section>
<div class="sec-h"><h2>Mới về</h2><a href="${url("shop")}">Xem tất cả</a></div>
<div class="grid" style="margin-bottom:72px">${P.slice(-8).reverse().map(card).join("")}</div>`});
