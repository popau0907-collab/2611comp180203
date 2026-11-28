/* Trang chi tiết sản phẩm: mã sản phẩm lấy từ đường dẫn (?id=...) */
boot(()=>{const id=param("id"),P=products(),p=P.find(x=>x.id===id),app=document.getElementById("app");
if(!p){app.innerHTML=`<div class="empty">Không tìm thấy sản phẩm. <a href="${url("shop")}">Quay lại cửa hàng</a></div>`;return}
const rel=P.filter(x=>x.id!==p.id&&x.cat===p.cat&&x.gender===p.gender);
const more=P.filter(x=>x.id!==p.id&&!rel.includes(x));
app.innerHTML=`<div class="pd"><div id="pimg">${art(p.shape,p.colors[0],p)}</div><div><div class="status">${GEN[p.gender]} · ${CATS[p.cat]}</div><h1 style="margin-top:12px">${esc(p.name)}</h1><div class="price">${fmt(p.price)}</div><p>${esc(p.desc)}</p>
<dl><dt>Chất liệu</dt><dd>${esc(p.mat)}</dd><dt>Còn lại</dt><dd>${p.stock} sản phẩm</dd></dl>
<div class="opt"><h4>Size <a href="#" id="sg" style="font-weight:400;margin-left:8px">Bảng hướng dẫn chọn size</a></h4><div class="chips" id="sz">${p.sizes.map((s,i)=>`<button class="chip" data-s="${s}" aria-pressed="${i===1}">${s}</button>`).join("")}</div></div>
<div class="opt"><h4>Màu sắc: <span id="cn">${p.colors[0]}</span></h4><div class="chips" id="co">${p.colors.map((c,i)=>`<button class="sw" data-c="${c}" title="${c}" aria-label="${c}" aria-pressed="${i===0}" style="background:${COLORS[c]}"></button>`).join("")}</div></div>
<div class="opt"><h4>Số lượng</h4><div class="qty"><button id="m" aria-label="Giảm">−</button><span id="q">1</span><button id="pl" aria-label="Tăng">+</button></div></div>
<button class="btn" id="add" style="margin-top:8px;width:100%">Thêm vào giỏ hàng</button></div></div>
<div class="sec-h"><h2>Sản phẩm liên quan</h2></div><div class="grid" style="margin-bottom:72px">${rel.concat(more).slice(0,4).map(card).join("")}</div>`;
let size=p.sizes[1],color=p.colors[0],q=1;
const pick=(el,b)=>[...el.children].forEach(x=>x.setAttribute("aria-pressed",x===b));
document.getElementById("sz").onclick=e=>{const b=e.target.closest("[data-s]");if(!b)return;size=b.dataset.s;pick(e.currentTarget,b)};
document.getElementById("co").onclick=e=>{const b=e.target.closest("[data-c]");if(!b)return;color=b.dataset.c;document.getElementById("cn").textContent=color;pick(e.currentTarget,b);document.getElementById("pimg").innerHTML=art(p.shape,color,p)};
document.getElementById("m").onclick=()=>{q=Math.max(1,q-1);document.getElementById("q").textContent=q};
document.getElementById("pl").onclick=()=>{q=Math.min(p.stock,q+1);document.getElementById("q").textContent=q};
document.getElementById("sg").onclick=e=>{e.preventDefault();const d=document.getElementById("dlg");d.innerHTML=`<h3>Hướng dẫn chọn size</h3><p style="color:var(--mute)">Số đo tham khảo. Nếu ở giữa hai size, hãy chọn size lớn hơn.</p><div class="scroll"><table><tr><th>Size</th><th>Chiều cao</th><th>Cân nặng</th></tr><tr><td>S</td><td>150–160 cm</td><td>42–52 kg</td></tr><tr><td>M</td><td>158–168 cm</td><td>50–60 kg</td></tr><tr><td>L</td><td>165–175 cm</td><td>58–70 kg</td></tr><tr><td>XL</td><td>172–182 cm</td><td>68–80 kg</td></tr></table></div><form method="dialog" style="margin-top:16px"><button class="btn sm">Đóng</button></form>`;d.showModal()};
document.getElementById("add").onclick=()=>{
if(!me()){flash("Hãy đăng nhập để thêm vào giỏ hàng");S.set("next",{k:"product",q:"id="+id});return go("login")}
if(me().role==="admin")return toast("Tài khoản quản trị không mua hàng");
const c=getCart(),f=c.find(x=>x.id===id&&x.size===size&&x.color===color);if(f)f.qty+=q;else c.push({id,size,color,qty:q});
S.set(cartKey(),c);toast("Đã thêm vào giỏ hàng");shell()}});
