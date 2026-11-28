/* Trang danh sách sản phẩm: lọc và sắp xếp */
const F={g:null,c:null,size:null,color:null,max:0,sort:"new"};
boot(()=>{
const g=param("g"),c=param("c");if(GEN[g])F.g=g;if(CATS[c])F.c=c;
document.getElementById("app").innerHTML=`<div class="shop"><aside class="filters" id="flt"></aside><section><div class="bar"><b id="cnt"></b><select id="sort" aria-label="Sắp xếp"><option value="new">Mới nhất</option><option value="asc">Giá tăng dần</option><option value="desc">Giá giảm dần</option></select></div><div class="grid" id="list"></div></section></div>`;
drawShop();
document.getElementById("flt").onclick=e=>{const b=e.target.closest("[data-k]");
if(b){const k=b.dataset.k;if(k==="max")F.max=+b.dataset.v;else F[k]=F[k]===b.dataset.v?null:b.dataset.v;drawShop()}
if(e.target.id==="reset"){Object.assign(F,{g:null,c:null,size:null,color:null,max:0});drawShop()}};
document.getElementById("sort").onchange=e=>{F.sort=e.target.value;drawShop()}});
const chips=(key,items)=>items.map(([v,l])=>`<button class="chip" data-k="${key}" data-v="${v}" aria-pressed="${F[key]===v}">${l}</button>`).join("");
function drawShop(){
document.getElementById("flt").innerHTML=`<div><h4>Giới tính</h4><div class="chips">${chips("g",Object.entries(GEN))}</div></div><div><h4>Danh mục</h4><div class="chips">${chips("c",Object.entries(CATS))}</div></div><div><h4>Size</h4><div class="chips">${chips("size",SIZES.map(s=>[s,s]))}</div></div><div><h4>Màu sắc</h4><div class="chips">${Object.keys(COLORS).map(c=>`<button class="sw" title="${c}" aria-label="${c}" data-k="color" data-v="${c}" aria-pressed="${F.color===c}" style="background:${COLORS[c]}"></button>`).join("")}</div></div><div><h4>Mức giá</h4><div class="chips">${[[250000,"Dưới 250k"],[400000,"Dưới 400k"],[0,"Mọi mức"]].map(([v,l])=>`<button class="chip" data-k="max" data-v="${v}" aria-pressed="${F.max===v}">${l}</button>`).join("")}</div></div><button class="btn ghost sm" id="reset">Xóa bộ lọc</button>`;
const L=products().filter(p=>(!F.g||p.gender===F.g)&&(!F.c||p.cat===F.c)&&(!F.size||p.sizes.includes(F.size))&&(!F.color||p.colors.includes(F.color))&&(!F.max||p.price<=F.max));
if(F.sort==="asc")L.sort((a,b)=>a.price-b.price);else if(F.sort==="desc")L.sort((a,b)=>b.price-a.price);else L.reverse();
document.getElementById("cnt").textContent=L.length+" sản phẩm";
document.getElementById("list").innerHTML=L.length?L.map(card).join(""):`<div class="empty" style="grid-column:1/-1">Không có sản phẩm khớp bộ lọc. Hãy bỏ bớt một điều kiện.</div>`;
document.getElementById("sort").value=F.sort}
