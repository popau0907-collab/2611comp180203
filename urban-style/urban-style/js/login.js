/* Đăng nhập và đăng ký */
let mode=param("m")==="up"?"up":"in";
boot(()=>{if(me())return go(me().role==="admin"?"admin-list":"shop");draw()});
function draw(){
document.getElementById("app").innerHTML=`<div class="auth box"><div class="tabs"><button class="chip" data-m="in" aria-pressed="${mode==="in"}">Đăng nhập</button><button class="chip" data-m="up" aria-pressed="${mode==="up"}">Đăng ký</button></div>
<form id="af" novalidate>${mode==="up"?`<label for="an">Họ tên</label><input id="an" autocomplete="name">`:""}
<label for="ae">Email</label><input id="ae" type="email" autocomplete="email"><label for="ap">Mật khẩu</label><input id="ap" type="password" autocomplete="${mode==="in"?"current-password":"new-password"}"><div class="err" id="ar"></div>
<button class="btn" style="width:100%;margin-top:10px">${mode==="in"?"Đăng nhập":"Tạo tài khoản"}</button></form>
<p style="color:var(--mute);font-size:13px;margin:16px 0 0">Tài khoản quản trị để thử: admin@urbanstyle.vn / admin123</p></div>`;
document.querySelector(".tabs").onclick=e=>{const b=e.target.closest("[data-m]");if(b){mode=b.dataset.m;draw()}};
document.getElementById("af").onsubmit=async e=>{e.preventDefault();
const g=id=>(document.getElementById(id)?.value||"").trim(),er=m=>document.getElementById("ar").textContent=m;
const em=g("ae").toLowerCase(),pw=document.getElementById("ap").value;
if(!/^\S+@\S+\.\S+$/.test(em))return er("Email chưa đúng định dạng.");
if(pw.length<6)return er("Mật khẩu cần ít nhất 6 ký tự.");
const U=users();let u;const h=await hash(pw);
if(mode==="up"){if(g("an").length<2)return er("Nhập họ tên.");
if(U.some(x=>x.email===em))return er("Email này đã được đăng ký. Hãy đăng nhập.");
u={uid:"u"+Date.now(),name:g("an"),email:em,pw:h,address:"",role:"customer"};U.push(u);S.set("users",U);flash("Đăng ký thành công")}
else{u=U.find(x=>x.email===em&&x.pw===h);if(!u)return er("Email hoặc mật khẩu chưa đúng.");flash("Đăng nhập thành công")}
S.set("session",{uid:u.uid,name:u.name,email:u.email,role:u.role,address:u.address});
const nx=S.get("next",null);S.set("next",null);
if(u.role==="admin")go("admin-list");else if(nx&&PAGES[nx.k]&&!nx.k.startsWith("admin"))go(nx.k,nx.q);else go("shop")}}
