/* Admin: quản lý sản phẩm (sửa giá, xóa) */
boot(()=>{if(adminOnly())return;render()});
function render(){const d=document.getElementById("dlg");
document.getElementById("app").innerHTML=`<div class="page"><h1>Quản lý sản phẩm</h1>${subnav("admin-list")}<div class="scroll"><table id="pt"><tr><th>Sản phẩm</th><th>Danh mục</th><th>Giá</th><th>Kho</th><th></th></tr>${products().map(p=>`<tr><td><a href="${url("product","id="+p.id)}">${esc(p.name)}</a></td><td>${CATS[p.cat]} ${GEN[p.gender].toLowerCase()}</td><td>${fmt(p.price)}</td><td>${p.stock}</td><td style="white-space:nowrap"><button class="btn ghost sm" data-ed="${p.id}">Sửa giá</button> <button class="btn danger sm" data-del="${p.id}">Xóa</button></td></tr>`).join("")}</table></div></div>`;
document.getElementById("pt").onclick=e=>{const P=products(),ed=e.target.closest("[data-ed]"),de=e.target.closest("[data-del]");
if(ed){const p=P.find(x=>x.id===ed.dataset.ed);
d.innerHTML=`<h3>Sửa giá</h3><p>${esc(p.name)}</p><label for="np">Giá mới (₫)</label><input id="np" type="number" min="1000" step="1000" value="${p.price}"><div style="display:flex;gap:8px;margin-top:16px"><button class="btn sm" id="sv">Lưu giá</button><button class="btn ghost sm" id="cl">Hủy</button></div>`;d.showModal();
document.getElementById("cl").onclick=()=>d.close();
document.getElementById("sv").onclick=()=>{const n=+document.getElementById("np").value;if(!(n>0))return;p.price=n;S.set("products",P);d.close();toast("Đã cập nhật giá");render()}}
if(de){const p=P.find(x=>x.id===de.dataset.del);
d.innerHTML=`<h3>Xóa sản phẩm?</h3><p>“${esc(p.name)}” sẽ biến mất khỏi cửa hàng.</p><div style="display:flex;gap:8px"><button class="btn danger sm" id="yes">Xóa sản phẩm</button><button class="btn ghost sm" id="cl">Giữ lại</button></div>`;d.showModal();
document.getElementById("cl").onclick=()=>d.close();
document.getElementById("yes").onclick=()=>{S.set("products",P.filter(x=>x.id!==p.id));d.close();toast("Đã xóa sản phẩm");render()}}}}
