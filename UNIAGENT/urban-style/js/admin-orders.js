/* Admin: lịch sử đặt hàng của tất cả khách */
boot(()=>{if(adminOnly())return;
const o=S.get("orders",[]).slice().reverse();
document.getElementById("app").innerHTML=`<div class="page"><h1>Lịch sử đặt hàng</h1>${subnav("admin-orders")}${o.length?o.map(x=>orderBox(x,true)).join(""):`<div class="empty">Chưa có khách nào đặt hàng.</div>`}</div>`});
