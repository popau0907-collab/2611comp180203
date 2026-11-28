/* Giỏ hàng và đặt hàng */
const draft={n:null,ph:"",ad:null};
boot(()=>{if(needLogin())return;render()});
function render(){const app=document.getElementById("app"),c=getCart(),P=products();
if(!c.length){app.innerHTML=`<div class="page"><h1>Giỏ hàng</h1><div class="empty">Giỏ hàng đang trống.<br><br><a class="btn" href="${url("shop")}">Chọn sản phẩm</a></div></div>`;shell();return}
const t=c.reduce((a,i)=>a+i.qty*(P.find(p=>p.id===i.id)?.price||0),0);
app.innerHTML=`<div class="page"><h1>Giỏ hàng</h1><div class="two" style="padding:0"><div class="box">${c.map((i,n)=>{const p=P.find(x=>x.id===i.id);if(!p)return"";return `<div class="line">${art(p.shape,i.color,p)}<div><a href="${url("product","id="+p.id)}"><b>${esc(p.name)}</b></a><div style="color:var(--mute);font-size:14px">Size ${i.size} · ${i.color} · ${fmt(p.price)}</div><div class="qty" style="margin-top:6px"><button data-d="${n}:-1" aria-label="Giảm">−</button><span>${i.qty}</span><button data-d="${n}:1" aria-label="Tăng">+</button></div></div><div style="text-align:right"><b>${fmt(p.price*i.qty)}</b><br><button class="ibtn" data-rm="${n}" style="color:var(--err)">Xóa</button></div></div>`}).join("")}</div>
<form class="box" id="co" novalidate><h3 style="margin-bottom:6px">Thông tin giao hàng</h3>
<label for="n">Họ tên</label><input id="n" value="${esc(draft.n??me().name)}"><div class="err" data-e="n"></div>
<label for="ph">Số điện thoại</label><input id="ph" inputmode="tel" value="${esc(draft.ph)}"><div class="err" data-e="ph"></div>
<label for="ad">Địa chỉ nhận hàng</label><textarea id="ad" rows="2">${esc(draft.ad??(me().address||""))}</textarea><div class="err" data-e="ad"></div>
<div class="row t"><span>Tổng tiền</span><span>${fmt(t)}</span></div><div style="color:var(--mute);font-size:14px;margin-bottom:14px">Thanh toán khi nhận hàng (COD).</div>
<button class="btn" style="width:100%">Xác nhận đặt hàng</button></form></div></div>`;
shell();
const f=document.getElementById("co");
f.oninput=e=>{draft[e.target.id]=e.target.value};
document.querySelector(".box").onclick=e=>{const d=e.target.closest("[data-d]"),r=e.target.closest("[data-rm]");const c=getCart();
if(d){const[n,s]=d.dataset.d.split(":");c[n].qty=Math.max(1,c[n].qty+ +s)}else if(r)c.splice(+r.dataset.rm,1);else return;S.set(cartKey(),c);render()};
f.onsubmit=e=>{e.preventDefault();const v=id=>document.getElementById(id).value.trim();let ok=true;
const chk=(id,bad,msg)=>{f.querySelector(`[data-e=${id}]`).textContent=bad?msg:"";if(bad)ok=false};
chk("n",v("n").length<2,"Nhập họ tên đầy đủ.");
chk("ph",!/^(0|\+84)\d{9}$/.test(v("ph").replace(/\s/g,"")),"Nhập số điện thoại 10 chữ số, ví dụ 0901234567.");
chk("ad",v("ad").length<8,"Nhập địa chỉ chi tiết (số nhà, đường, quận).");
if(!ok)return;
const items=getCart().map(i=>{const p=P.find(x=>x.id===i.id);return{id:i.id,name:p.name,size:i.size,color:i.color,qty:i.qty,price:p.price}});
const o=S.get("orders",[]);o.push({id:"DH"+Date.now().toString().slice(-7),uid:me().uid,customer:v("n"),phone:v("ph"),address:v("ad"),items,total:items.reduce((a,i)=>a+i.price*i.qty,0),time:new Date().toISOString(),status:"Đang xử lý"});
S.set("orders",o);S.set(cartKey(),[]);flash("Đặt hàng thành công");go("orders")}}
