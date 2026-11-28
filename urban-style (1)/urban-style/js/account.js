/* Tài khoản: cập nhật hồ sơ và đổi mật khẩu */
let tab=param("t")==="info"?"info":"pw";
boot(()=>{if(needLogin())return;draw()});
function draw(){const u=me();
document.getElementById("app").innerHTML=`<div class="acc"><h1>Tài khoản của tôi</h1><p style="color:var(--mute);margin:-8px 0 16px">${esc(u.email)}${u.role==="admin"?" · Quản trị viên":""}</p>
<div class="tabs"><button class="chip" data-t="pw" aria-pressed="${tab==="pw"}">Đổi mật khẩu</button><button class="chip" data-t="info" aria-pressed="${tab==="info"}">Thông tin cá nhân</button></div>
<div class="box">${tab==="pw"?pwForm():infoForm()}</div></div>`;
document.querySelector(".tabs").onclick=e=>{const b=e.target.closest("[data-t]");if(b){tab=b.dataset.t;draw()}};
tab==="pw"?bindPw():bindInfo()}

const pwField=(id,lb,ac)=>`<label for="${id}">${lb}</label><div class="pwrap"><input id="${id}" type="password" autocomplete="${ac}"><button type="button" class="eye" data-eye="${id}">Hiện</button></div>`;
function pwForm(){return `<form id="pf" novalidate>${pwField("po","Mật khẩu hiện tại","current-password")}${pwField("pn","Mật khẩu mới","new-password")}
<div class="meter"><i id="mt"></i></div><div class="mtxt" id="mx"></div>
<ul class="rules" id="rl"><li data-r="len">Ít nhất 6 ký tự</li><li data-r="mix">Có cả chữ và số</li><li data-r="diff">Khác mật khẩu hiện tại</li></ul>
${pwField("pc","Nhập lại mật khẩu mới","new-password")}
<div class="err" id="pe"></div><button class="btn" style="width:100%;margin-top:10px">Cập nhật mật khẩu</button></form>`}
function bindPw(){const f=document.getElementById("pf"),$=id=>document.getElementById(id);
f.onclick=e=>{const b=e.target.closest("[data-eye]");if(!b)return;const i=$(b.dataset.eye),show=i.type==="password";i.type=show?"text":"password";b.textContent=show?"Ẩn":"Hiện"};
const check=()=>{const n=$("pn").value,o=$("po").value;
const r={len:n.length>=6,mix:/[A-Za-z]/.test(n)&&/\d/.test(n),diff:n.length>0&&n!==o};
f.querySelectorAll("[data-r]").forEach(li=>li.classList.toggle("ok",r[li.dataset.r]));
let sc=0;if(n.length>=6)sc++;if(n.length>=10)sc++;if(r.mix)sc++;if(/[^A-Za-z0-9]/.test(n)||(/[A-Z]/.test(n)&&/[a-z]/.test(n)))sc++;
const L=[["0%","var(--err)",""],["25%","var(--err)","Yếu"],["50%","#e08a00","Trung bình"],["78%","#7aa800","Khá mạnh"],["100%","var(--ok)","Mạnh"]][n?sc:0];
$("mt").style.width=L[0];$("mt").style.background=L[1];$("mx").textContent=L[2]};
$("pn").oninput=check;$("po").oninput=check;
f.onsubmit=async e=>{e.preventDefault();const er=m=>$("pe").textContent=m,o=$("po").value,n=$("pn").value,c=$("pc").value;
if(!o)return er("Nhập mật khẩu hiện tại.");
if(n.length<6)return er("Mật khẩu mới cần ít nhất 6 ký tự.");
if(n===o)return er("Mật khẩu mới phải khác mật khẩu hiện tại.");
if(n!==c)return er("Hai mật khẩu mới chưa khớp nhau.");
const U=users(),x=U.find(v=>v.uid===me().uid);
if(!x||x.pw!==await hash(o))return er("Mật khẩu hiện tại chưa đúng.");
x.pw=await hash(n);S.set("users",U);er("");f.reset();check();toast("Đã đổi mật khẩu thành công")}}

function infoForm(){const u=me();return `<form id="if" novalidate><label for="in">Họ tên</label><input id="in" maxlength="60" autocomplete="name" value="${esc(u.name)}">
<label for="ia">Địa chỉ giao hàng mặc định</label><input id="ia" maxlength="160" autocomplete="street-address" value="${esc(u.address||"")}">
<div class="err" id="ie"></div><div class="okmsg" id="io"></div><button class="btn" style="width:100%;margin-top:10px">Lưu thay đổi</button></form>`}
function bindInfo(){const $=id=>document.getElementById(id);
$("if").onsubmit=e=>{e.preventDefault();const nm=$("in").value.trim(),ad=$("ia").value.trim();
if(nm.length<2)return $("ie").textContent="Nhập họ tên (ít nhất 2 ký tự).";
const U=users(),x=U.find(v=>v.uid===me().uid);if(x){x.name=nm;x.address=ad;S.set("users",U)}
S.set("session",{...me(),name:nm,address:ad});draw();shell();toast("Đã lưu thông tin")}}
