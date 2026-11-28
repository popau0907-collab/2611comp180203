/* Trang góp ý: khách gửi góp ý, xem góp ý của mọi người (không hiện email) */
let rating=0;
const TYPES=["Sản phẩm","Giao diện website","Mua hàng và thanh toán","Khác"];
const stars=n=>"★".repeat(n)+"☆".repeat(5-n);
boot(()=>{const u=me();
document.getElementById("app").innerHTML=`<div class="page"><h1>Góp ý cho Urban Style</h1><p class="lead">Bạn thấy sản phẩm, giao diện hay cách mua hàng chỗ nào chưa ổn? Hãy cho chúng mình biết để cải thiện.</p>
<div class="two" style="padding:0"><form class="box" id="ff" novalidate><h3 style="margin-bottom:6px">Gửi góp ý</h3>
<label for="fn">Tên của bạn</label><input id="fn" maxlength="40" autocomplete="name" value="${u?esc(u.name):""}">
<label for="fe">Email (không bắt buộc, chỉ quản trị viên thấy)</label><input id="fe" type="email" maxlength="80" autocomplete="email" value="${u?esc(u.email):""}">
<label for="ft">Bạn góp ý về</label><select id="ft" style="width:100%">${TYPES.map(t=>`<option>${t}</option>`).join("")}</select>
<label id="rl">Mức hài lòng</label><div class="stars" role="radiogroup" aria-labelledby="rl">${[1,2,3,4,5].map(n=>`<button type="button" class="star" role="radio" aria-checked="false" aria-label="${n} sao" data-r="${n}">★</button>`).join("")}</div>
<label for="fm">Nội dung góp ý</label><textarea id="fm" rows="5" maxlength="500"></textarea><div class="cnt" id="cnt">0/500</div>
<div class="err" id="fr"></div><button class="btn" style="width:100%;margin-top:10px">Gửi góp ý</button></form>
<div><h3>Khách hàng nói gì</h3><div id="sum"></div><div id="fl"></div></div></div></div>`;
const f=document.getElementById("ff");
f.querySelector(".stars").onclick=e=>{const b=e.target.closest("[data-r]");if(!b)return;rating=+b.dataset.r;
f.querySelectorAll(".star").forEach(s=>{const on=+s.dataset.r<=rating;s.classList.toggle("on",on);s.setAttribute("aria-checked",+s.dataset.r===rating)})};
document.getElementById("fm").oninput=e=>document.getElementById("cnt").textContent=e.target.value.length+"/500";
f.onsubmit=e=>{e.preventDefault();const v=id=>document.getElementById(id).value.trim(),er=m=>document.getElementById("fr").textContent=m;
if(!rating)return er("Hãy chọn số sao bạn hài lòng.");
if(v("fm").length<10)return er("Nội dung góp ý cần ít nhất 10 ký tự.");
if(v("fe")&&!/^\S+@\S+\.\S+$/.test(v("fe")))return er("Email chưa đúng định dạng, hoặc để trống.");
const L=S.get("feedback",[]);L.push({id:"f"+Date.now(),name:v("fn")||"Khách",email:v("fe"),type:v("ft"),rating,text:v("fm"),time:new Date().toISOString()});
S.set("feedback",L);er("");rating=0;document.getElementById("fm").value="";document.getElementById("cnt").textContent="0/500";
f.querySelectorAll(".star").forEach(s=>{s.classList.remove("on");s.setAttribute("aria-checked","false")});
toast("Cảm ơn bạn đã góp ý");list()};
list()});
function list(){const L=S.get("feedback",[]).slice().reverse();
document.getElementById("sum").innerHTML=L.length?`<div class="sum"><b>${(L.reduce((a,x)=>a+x.rating,0)/L.length).toFixed(1)}</b><span><span class="st">★</span> trên ${L.length} góp ý</span></div>`:"";
document.getElementById("fl").innerHTML=L.length?L.slice(0,20).map(x=>`<div class="fb"><div class="top"><b>${esc(x.name)}</b><span class="st" aria-label="${x.rating} sao">${stars(x.rating)}</span></div><small>${esc(x.type)} · ${dt(x.time)}</small><p>${esc(x.text)}</p></div>`).join(""):`<div class="empty">Chưa có góp ý nào. Hãy là người đầu tiên.</div>`}
