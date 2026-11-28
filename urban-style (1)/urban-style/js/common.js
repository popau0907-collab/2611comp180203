"use strict";
/* Dùng chung cho mọi trang: dữ liệu, lưu trữ, đăng nhập, header/footer */
const ROOT=document.body.dataset.root||"";
const PAGE=document.body.dataset.page||"home";
const PAGES={home:"index.html",shop:"pages/shop.html",product:"pages/product.html",cart:"pages/cart.html",orders:"pages/orders.html",login:"pages/login.html",feedback:"pages/feedback.html",about:"pages/about.html",contact:"pages/contact.html",account:"pages/account.html","admin-contact":"pages/admin-contact.html","admin-feedback":"pages/admin-feedback.html","admin-add":"pages/admin-add.html","admin-list":"pages/admin-list.html","admin-orders":"pages/admin-orders.html"};
const url=(k,q)=>ROOT+PAGES[k]+(q?"?"+q:"");
const go=(k,q)=>{location.href=url(k,q)};
const param=k=>new URLSearchParams(location.search).get(k);

const COLORS={"Đen":"#1b1b1f","Trắng":"#f4f4f2","Xám":"#8b8f97","Navy":"#1f2a56","Be":"#cbbd9f","Xanh rêu":"#55633f","Cam":"#d9721f","Kem":"#ebe6d8","Xanh nhạt":"#9dbde0","Xanh đậm":"#2f5d9b"};
const SIZES=["S","M","L","XL"];
const CATS={ao:"Áo",quan:"Quần"},GEN={nam:"Nam",nu:"Nữ"};
const SHAPES={
tee:'<path d="M70 30 45 45 15 85l30 20 13-15v125h84V90l13 15 30-20-30-40-25-15q-30 22-60 0z"/>',
shirt:'<path d="M70 28 40 40 12 170l26 6 20-76v115h84V100l20 76 26-6L160 40l-30-12q-30 20-60 0z"/>',
hoodie:'<path d="M70 28 40 40 12 170l26 6 20-76v115h84V100l20 76 26-6L160 40l-30-12q-30 20-60 0z"/><path d="M70 28q5-24 30-24t30 24q-30 40-60 0z" opacity=".78"/><path d="M72 160h56l8 30H64z" opacity=".6"/>',
pants:'<path d="M58 20h84l10 200h-44l-8-140-8 140H48z"/>',
shorts:'<path d="M56 40h88l14 112h-50l-8-60-8 60H42z"/>'};
/* Hình vẽ dự phòng */
function svgArt(shape,color){const c=COLORS[color]||color;const light=["Trắng","Be"].includes(color);
return `<svg viewBox="0 0 200 240" fill="${c}" stroke="${light?'rgba(0,0,0,.28)':'rgba(255,255,255,.18)'}" stroke-width="2" stroke-linejoin="round" aria-hidden="true">${SHAPES[shape]||SHAPES.tee}</svg>`}
/* Ảnh dùng trực tiếp theo tên file trong thư mục images/ */
const photo=(file,alt)=>`<div class="pic"><img src="${ROOT}images/${file}" alt="${alt}" loading="lazy"></div>`;
/* Ảnh sản phẩm: ưu tiên ảnh thật (p.images[màu] hoặc p.image do admin tải lên), thiếu file thì dùng hình vẽ */
function art(shape,color,p){const f=p&&p.images&&p.images[color];
const src=f?(/^(data:|https?:)/.test(f)?f:ROOT+"images/"+f):(p&&p.image)||"";
if(src)return `<div class="pic"><img src="${esc(src)}" alt="${esc(p.name)} màu ${esc(color)}" loading="lazy" data-shape="${shape}" data-color="${esc(color)}"></div>`;
return `<div class="pic">${svgArt(shape,color)}</div>`}
document.addEventListener("error",e=>{const i=e.target;if(i.tagName==="IMG"&&i.dataset.shape&&i.parentNode)i.parentNode.innerHTML=svgArt(i.dataset.shape,i.dataset.color)},true);

/* Lưu trữ bằng Local Storage */
const mem={};
const S={get(k,d){try{const v=localStorage.getItem("us:"+k);return v?JSON.parse(v):d}catch(e){return mem[k]??d}},
set(k,v){try{localStorage.setItem("us:"+k,JSON.stringify(v))}catch(e){mem[k]=v}}};
const fmt=n=>n.toLocaleString("vi-VN")+"₫";
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
/* Danh sách sản phẩm: lấy từ js/products-data.js. Khi đổi PRODUCT_DATA_VERSION sẽ nạp lại, vẫn giữ sản phẩm admin đã đăng */
function products(){const v=S.get("products_v",0),cur=S.get("products",null);
if(cur&&v===PRODUCT_DATA_VERSION)return cur;
const ids=PRODUCT_DATA.map(p=>p.id);
const custom=(cur||[]).filter(p=>!ids.includes(p.id)&&!/^p\d{1,3}$/.test(p.id));
const list=PRODUCT_DATA.concat(custom);S.set("products",list);S.set("products_v",PRODUCT_DATA_VERSION);return list}
const users=()=>S.get("users",[]);
const me=()=>S.get("session",null);
async function hash(s){try{const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode("us|"+s));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("")}catch(e){return"x"+btoa(unescape(encodeURIComponent("us|"+s)))}}
async function ensureAdmin(){const u=users();if(!u.some(x=>x.role==="admin")){u.push({uid:"admin",name:"Quản trị viên",email:"admin@urbanstyle.vn",pw:await hash("admin123"),address:"",role:"admin"});S.set("users",u)}}
const cartKey=()=>"cart:"+me().uid;
const getCart=()=>me()?S.get(cartKey(),[]):[];
const dt=s=>new Date(s).toLocaleString("vi-VN",{dateStyle:"short",timeStyle:"short"});

/* Thông báo. flash() lưu lại để hiện sau khi chuyển trang */
function toast(m){const t=document.getElementById("toast");t.textContent=m;t.classList.add("show");clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove("show"),2400)}
const flash=m=>S.set("flash",m);

/* Thành phần dùng lại */
function card(p){return `<a class="card" href="${url("product","id="+p.id)}">${art(p.shape,p.colors[0],p)}<h3>${esc(p.name)}</h3><div class="price">${fmt(p.price)}</div><div class="dots">${p.colors.map(c=>`<span class="dot" title="${c}" style="background:${COLORS[c]}"></span>`).join("")}</div></a>`}
function orderBox(o,admin){return `<div class="box" style="margin-bottom:14px"><div class="row" style="margin-top:0"><b>${o.id}</b><span class="status">${o.status}</span></div><div style="color:var(--mute);font-size:14px">${dt(o.time)}${admin?` · ${esc(o.customer)} · ${esc(o.phone)} · ${esc(o.address)}`:""}</div>${o.items.map(i=>`<div class="row" style="font-size:15px"><span>${esc(i.name)} (${i.size}, ${i.color}) × ${i.qty}</span><span>${fmt(i.price*i.qty)}</span></div>`).join("")}<div class="row t"><span>Tổng tiền</span><span>${fmt(o.total)}</span></div></div>`}
function needLogin(){if(!me()){S.set("next",{k:PAGE,q:location.search.slice(1)});go("login");return true}return false}
function adminOnly(){if(!me()||me().role!=="admin"){flash("Trang này chỉ dành cho quản trị viên");go("login");return true}return false}
const subnav=a=>`<div class="sub">${[["admin-add","Đăng sản phẩm"],["admin-list","Quản lý sản phẩm"],["admin-orders","Lịch sử đặt hàng"],["admin-feedback","Góp ý khách hàng"],["admin-contact","Liên hệ khách hàng"]].map(([h,l])=>`<a class="chip" href="${url(h)}" aria-pressed="${a===h}" style="text-decoration:none">${l}</a>`).join("")}</div>`;

/* Khung trang: header, footer, thông báo, hộp thoại */
function layout(){const app=document.getElementById("app");
const h=document.createElement("header");
h.innerHTML=`<div class="wrap nav"><a class="logo" href="${url("home")}">urban<i>.</i>style</a><nav id="nav"></nav><a class="ibtn" href="${url("cart")}" id="cartlink">Giỏ hàng</a><button class="ibtn" id="theme" aria-label="Đổi nền sáng hoặc tối" title="Đổi nền sáng/tối">◐</button><span id="acct"></span></div>`;
app.before(h);
const f=document.createElement("footer");
f.innerHTML=`<div class="wrap"><div><b>Urban Style</b>Cửa hàng quần áo nam nữ dành cho người trẻ thành phố. Đồ án cuối kỳ môn Thiết kế Web (COMP1802), Khoa Công nghệ thông tin, Trường Đại học Sư phạm TP. Hồ Chí Minh.</div><div><b>Mua sắm</b>Thanh toán khi nhận hàng (COD)<br>Bảng hướng dẫn chọn size trên mỗi sản phẩm<br><a href="${url("about")}">Giới thiệu</a> · <a href="${url("contact")}">Liên hệ</a> · <a href="${url("feedback")}">Góp ý</a></div><div><b>Nhóm thực hiện</b>Bùi Nguyễn Hà Anh<br>Lưu Thị Phúc Quí<br>Trần Ngọc Bảo Trân<br>Lê Đoan Trang<br>Nguyễn Ngọc Minh Thư</div></div>`;
app.after(f);
document.body.insertAdjacentHTML("beforeend",`<div class="toast" id="toast" role="status"></div><dialog id="dlg"></dialog>`)}
function shell(){const u=me();
const on=(...k)=>k.includes(PAGE)?' class="on"':'';
document.getElementById("nav").innerHTML=`<a href="${url("home")}"${on("home")}>Trang chủ</a><a href="${url("shop")}"${on("shop","product")}>Cửa hàng</a>`+`<a href="${url("about")}"${on("about")}>Giới thiệu</a><a href="${url("contact")}"${on("contact")}>Liên hệ</a><a href="${url("feedback")}"${on("feedback")}>Góp ý</a>`+(u?(u.role==="admin"?`<a href="${url("admin-list")}"${on("admin-add","admin-list","admin-orders","admin-feedback","admin-contact")}>Quản trị</a>`:`<a href="${url("orders")}"${on("orders")}>Đơn hàng</a>`):"");
const n=getCart().reduce((a,b)=>a+b.qty,0);
document.getElementById("cartlink").innerHTML="Giỏ hàng"+(n?`<span class="badge">${n}</span>`:"");
document.getElementById("acct").innerHTML=u?`<a class="ibtn${PAGE==="account"?" on":""}" href="${url("account")}" title="${esc(u.name)}">Tài khoản</a><button class="ibtn" id="out">Đăng xuất</button>`:`<a class="ibtn" href="${url("login")}">Đăng nhập</a>`;
document.getElementById("theme").onclick=()=>{const cur=document.documentElement.dataset.theme||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");const t=cur==="dark"?"light":"dark";document.documentElement.dataset.theme=t;S.set("theme",t)};
const o=document.getElementById("out");if(o)o.onclick=()=>{S.set("session",null);flash("Đã đăng xuất");go("home")}}
/* Mỗi trang gọi boot(hàmVẽTrang) */
function boot(fn){document.addEventListener("DOMContentLoaded",async()=>{await ensureAdmin();layout();fn();shell();fx();const m=S.get("flash",null);if(m){S.set("flash",null);toast(m)}})}

/* Nền sáng/tối đã chọn lần trước */
{const t=S.get("theme",null);if(t)document.documentElement.dataset.theme=t}

/* ===== Hiệu ứng động: hiện dần khi cuộn, đếm số, chuyển trang, ripple, nút lên đầu trang ===== */
const FX_SEL=".card,.cat,.sec-h,.cta,.box,.fb,.line,.feat,.stat,.member,.faq details,.hero .trio,.ticker,.page>h1";
function fx(){
if(fx.on)return;fx.on=true;
const calm=matchMedia("(prefers-reduced-motion: reduce)").matches;
const count=el=>{const to=+el.dataset.count||0;if(calm){el.textContent=to.toLocaleString("vi-VN");return}
const t0=performance.now(),D=1400;const step=t=>{const k=Math.min(1,(t-t0)/D),e=1-Math.pow(1-k,3);el.textContent=Math.round(to*e).toLocaleString("vi-VN");if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)};
const io=new IntersectionObserver(es=>es.forEach(en=>{if(!en.isIntersecting)return;const el=en.target;io.unobserve(el);el.classList.add("in");el.querySelectorAll("[data-count]").forEach(count);if(el.dataset.count)count(el)}),{threshold:.12,rootMargin:"0px 0px -4% 0px"});
const tag=root=>{if(calm||!root.querySelectorAll)return;const L=[...(root.matches&&root.matches(FX_SEL)?[root]:[]),...root.querySelectorAll(FX_SEL)];let i=0;
L.forEach(el=>{if(el.dataset.fx||el.closest("dialog"))return;el.dataset.fx="1";el.classList.add("rv");el.style.setProperty("--d",Math.min(i++,8)*60+"ms");io.observe(el)});
(root.querySelectorAll?root.querySelectorAll("[data-count]"):[]).forEach(c=>{if(!c.closest(".rv"))io.observe(c)})};
const app=document.getElementById("app");tag(app);
if(calm)app.querySelectorAll("[data-count]").forEach(count);
new MutationObserver(m=>m.forEach(r=>r.addedNodes.forEach(n=>n.nodeType===1&&tag(n)))).observe(app,{childList:true,subtree:true});
/* đổ bóng header khi cuộn + nút lên đầu trang */
const hd=document.querySelector("header"),up=document.createElement("button");up.className="up";up.setAttribute("aria-label","Lên đầu trang");up.textContent="↑";document.body.appendChild(up);
up.onclick=()=>scrollTo({top:0,behavior:calm?"auto":"smooth"});
const onScroll=()=>{const y=scrollY;if(hd)hd.classList.toggle("scrolled",y>8);up.classList.toggle("show",y>500)};
addEventListener("scroll",onScroll,{passive:true});onScroll();
/* ripple khi bấm nút */
document.addEventListener("click",e=>{const b=e.target.closest(".btn");if(!b||calm)return;const r=b.getBoundingClientRect(),d=Math.max(r.width,r.height),s=document.createElement("span");
s.className="rip";s.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX-r.left-d/2}px;top:${e.clientY-r.top-d/2}px`;b.appendChild(s);setTimeout(()=>s.remove(),600)});
/* mờ dần khi rời trang */
document.addEventListener("click",e=>{const a=e.target.closest("a[href]");if(!a||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||a.target||a.hasAttribute("download")||calm)return;
let u;try{u=new URL(a.href,location.href)}catch(x){return}if(u.origin!==location.origin||u.protocol==="mailto:"||u.protocol==="tel:"||(u.pathname===location.pathname&&u.search===location.search))return;
e.preventDefault();document.body.classList.add("leave");setTimeout(()=>{location.href=a.href},180)});
addEventListener("pageshow",e=>{if(e.persisted)document.body.classList.remove("leave")})}
