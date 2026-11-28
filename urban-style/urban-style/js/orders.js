/* Lịch sử đơn hàng của khách */
boot(()=>{if(needLogin())return;
const o=S.get("orders",[]).filter(x=>x.uid===me().uid).reverse();
document.getElementById("app").innerHTML=`<div class="page"><h1>Lịch sử đơn hàng</h1>${o.length?o.map(x=>orderBox(x)).join(""):`<div class="empty">Bạn chưa có đơn hàng nào.<br><br><a class="btn" href="${url("shop")}">Bắt đầu mua sắm</a></div>`}</div>`});
