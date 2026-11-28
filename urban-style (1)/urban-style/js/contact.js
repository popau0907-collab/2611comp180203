/* Trang liên hệ: thông tin cửa hàng + form gửi liên hệ (lưu Local Storage, admin xem ở Quản trị → Liên hệ khách hàng) */
const INFO=[["📍","Địa chỉ","280 An Dương Vương, Phường 4, Quận 5, TP. Hồ Chí Minh"],["📞","Hotline","1900 0000 (8:00 – 21:00 mỗi ngày)"],["✉️","Email","hello@urbanstyle.vn"],["🕗","Giờ mở cửa","Thứ Hai – Chủ Nhật, 8:00 – 21:00"]];
const SUBJ=["Hỏi về sản phẩm","Hỏi về đơn hàng","Hợp tác","Khác"];
boot(()=>{const u=me();
document.getElementById("app").innerHTML=`<div class="page"><h1>Liên hệ</h1><p class="lead">Cần tư vấn size, hỏi về đơn hàng hay muốn hợp tác? Gửi tin cho chúng mình, sẽ có người phản hồi sớm.</p>
<div class="two" style="padding:0"><div class="box" id="cb"><form id="cf" novalidate><h3 style="margin-bottom:6px">Gửi tin nhắn</h3>
<label for="cn">Họ tên</label><input id="cn" maxlength="60" autocomplete="name" value="${u?esc(u.name):""}">
<div class="form2"><div><label for="ce">Email</label><input id="ce" type="email" maxlength="80" autocomplete="email" value="${u?esc(u.email):""}"></div><div><label for="cp">Số điện thoại</label><input id="cp" type="tel" maxlength="14" autocomplete="tel"></div></div>
<label for="cs">Chủ đề</label><select id="cs" style="width:100%">${SUBJ.map(t=>`<option>${t}</option>`).join("")}</select>
<label for="cm">Nội dung</label><textarea id="cm" rows="5" maxlength="600"></textarea><div class="cnt" id="cc">0/600</div>
<div class="err" id="ce2"></div><button class="btn" style="width:100%;margin-top:10px">Gửi liên hệ</button></form></div>
<div class="cinfo">${INFO.map(([i,t,v])=>`<div class="ci"><div class="ic">${i}</div><div><b>${t}</b><span>${v}</span></div></div>`).join("")}
<a class="btn ghost" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(INFO[0][2])}">Chỉ đường trên Google Maps</a></div></div></div>`;
const $=id=>document.getElementById(id);
$("cm").oninput=e=>$("cc").textContent=e.target.value.length+"/600";
$("cf").onsubmit=e=>{e.preventDefault();const v=id=>$(id).value.trim(),er=m=>$("ce2").textContent=m;
if(v("cn").length<2)return er("Nhập họ tên.");
if(!/^\S+@\S+\.\S+$/.test(v("ce")))return er("Email chưa đúng định dạng.");
if(v("cp")&&!/^(0|\+84)\d{9}$/.test(v("cp").replace(/[\s.-]/g,"")))return er("Số điện thoại chưa đúng (ví dụ 0901234567), hoặc để trống.");
if(v("cm").length<10)return er("Nội dung cần ít nhất 10 ký tự.");
const L=S.get("contacts",[]);L.push({id:"c"+Date.now(),name:v("cn"),email:v("ce"),phone:v("cp"),subject:v("cs"),text:v("cm"),time:new Date().toISOString(),done:false});S.set("contacts",L);
$("cb").innerHTML=`<div class="done"><svg viewBox="0 0 84 84" aria-hidden="true"><circle cx="42" cy="42" r="34"/><path d="M27 43l10 10 20-22"/></svg><h3>Đã gửi liên hệ</h3><p style="color:var(--mute)">Cảm ơn bạn. Chúng mình sẽ phản hồi qua email hoặc điện thoại bạn đã để lại.</p><button class="btn ghost sm" id="again">Gửi tin khác</button></div>`;
$("again").onclick=()=>location.reload()}});
