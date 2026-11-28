/* Admin: xem, đánh dấu đã xử lý và xóa tin liên hệ */
boot(()=>{if(adminOnly())return;render()});
function render(){const L=S.get("contacts",[]).slice().reverse(),n=L.filter(x=>!x.done).length;
document.getElementById("app").innerHTML=`<div class="page"><h1>Liên hệ khách hàng</h1>${subnav("admin-contact")}
${L.length?`<p style="color:var(--mute)">${L.length} tin · <b style="color:var(--ink)">${n}</b> chưa xử lý</p>`:""}
<div class="box" id="cl">${L.length?L.map(x=>`<div class="fb"><div class="top"><b>${esc(x.name)} · ${esc(x.email)}${x.phone?" · "+esc(x.phone):""}</b><span class="tag${x.done?"":" new"}">${x.done?"Đã xử lý":"Mới"}</span></div><small>${esc(x.subject)} · ${dt(x.time)}</small><p>${esc(x.text)}</p>
<div style="display:flex;gap:8px;margin-top:10px"><button class="btn ghost sm" data-done="${x.id}">${x.done?"Đánh dấu chưa xử lý":"Đánh dấu đã xử lý"}</button><button class="btn danger sm" data-del="${x.id}">Xóa</button></div></div>`).join(""):`<div class="empty">Chưa có tin liên hệ nào.</div>`}</div></div>`;
document.getElementById("cl").onclick=e=>{const d=e.target.closest("[data-done]"),x=e.target.closest("[data-del]");
if(d){const A=S.get("contacts",[]),c=A.find(v=>v.id===d.dataset.done);if(c){c.done=!c.done;S.set("contacts",A);render()}}
if(x){S.set("contacts",S.get("contacts",[]).filter(v=>v.id!==x.dataset.del));toast("Đã xóa tin liên hệ");render()}}}
