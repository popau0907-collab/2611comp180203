/* Admin: xem và xóa góp ý của khách (có email) */
boot(()=>{if(adminOnly())return;render()});
function render(){const L=S.get("feedback",[]).slice().reverse();
document.getElementById("app").innerHTML=`<div class="page"><h1>Góp ý khách hàng</h1>${subnav("admin-feedback")}
${L.length?`<p style="color:var(--mute)">${L.length} góp ý · điểm trung bình <b style="color:var(--ink)">${(L.reduce((a,x)=>a+x.rating,0)/L.length).toFixed(1)}/5</b></p>`:""}
<div class="box">${L.length?L.map(x=>`<div class="fb"><div class="top"><b>${esc(x.name)}${x.email?` · ${esc(x.email)}`:""}</b><span class="st" aria-label="${x.rating} sao">${"★".repeat(x.rating)+"☆".repeat(5-x.rating)}</span></div><small>${esc(x.type)} · ${dt(x.time)}</small><p>${esc(x.text)}</p><button class="btn danger sm" data-del="${x.id}" style="margin-top:10px">Xóa</button></div>`).join(""):`<div class="empty">Chưa có góp ý nào.</div>`}</div></div>`;
document.querySelector(".box").onclick=e=>{const b=e.target.closest("[data-del]");if(!b)return;
S.set("feedback",S.get("feedback",[]).filter(x=>x.id!==b.dataset.del));toast("Đã xóa góp ý");render()}}
