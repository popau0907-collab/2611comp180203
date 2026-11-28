/* =====================================================================
   DỮ LIỆU SẢN PHẨM (tách riêng để dễ sửa)
   ---------------------------------------------------------------------
   Mỗi sản phẩm là một khối {...}. Các trường:
     id       mã duy nhất (p1, p2, ...)
     cat      "ao" hoặc "quan"            gender  "nam" hoặc "nu"
     shape    tee | shirt | hoodie | pants | shorts  (hình vẽ dự phòng khi chưa có ảnh)
     colors   chọn trong: Đen, Trắng, Xám, Navy, Be, Xanh rêu
     images   ảnh thật theo từng màu, tên file nằm trong thư mục images/products/
              ví dụ:  images:{ "Đen":"ao-thun-den.jpg", "Trắng":"ao-thun-trang.jpg" }
              màu nào chưa có ảnh sẽ tự dùng hình vẽ.
   Sau khi sửa file này, TĂNG số PRODUCT_DATA_VERSION lên 1 để trình duyệt nạp lại.
   ===================================================================== */
const PRODUCT_DATA_VERSION = 3;
const PRODUCT_DATA = [
  {id:"p1", name:"Áo thun boxy Daily", cat:"ao", gender:"nam", price:259000, shape:"tee", mat:"Cotton 100% 240gsm",
   desc:"Form rộng vừa, cổ tròn dày, giữ dáng sau nhiều lần giặt.",
   colors:["Đen", "Trắng", "Xám"], sizes:["S", "M", "L", "XL"], stock:20,
   images:{ "Đen":"p1-ao-thun-boxy-den.jpg", "Trắng":"p1-ao-thun-boxy-trang.jpg", "Xám":"p1-ao-thun-boxy-xam.jpg" }},
  {id:"p2", name:"Áo sơ mi tay dài Linen", cat:"ao", gender:"nam", price:389000, shape:"shirt", mat:"Linen pha cotton",
   desc:"Thoáng mát, hơi nhăn tự nhiên, hợp đi làm và đi chơi.",
   colors:["Trắng", "Be", "Navy"], sizes:["S", "M", "L", "XL"], stock:23,
   images:{ "Trắng":"p2-somi-linen-trang.jpg", "Be":"p2-somi-linen-be.jpg", "Navy":"p2-somi-linen-navy.jpg" }},
  {id:"p3", name:"Hoodie nỉ Street", cat:"ao", gender:"nam", price:489000, shape:"hoodie", mat:"Nỉ bông 380gsm",
   desc:"Mũ hai lớp, túi kangaroo, bo tay chắc chắn.",
   colors:["Đen", "Xám", "Xanh rêu"], sizes:["S", "M", "L", "XL"], stock:26,
   images:{ "Đen":"p3-hoodie-street-den.jpg", "Xám":"p3-hoodie-street-xam.jpg", "Xanh rêu":"p3-hoodie-street-reu.jpg" }},
  {id:"p4", name:"Quần jogger Ống suông", cat:"quan", gender:"nam", price:359000, shape:"pants", mat:"Kaki co giãn",
   desc:"Lưng thun có dây rút, ống suông gọn, dễ phối giày.",
   colors:["Đen", "Be", "Navy"], sizes:["S", "M", "L", "XL"], stock:29,
   images:{ "Đen":"p4-jogger-suong-den.jpg", "Be":"p4-jogger-suong-be.jpg", "Navy":"p4-jogger-suong-navy.jpg" }},
  {id:"p5", name:"Quần short Kaki Weekend", cat:"quan", gender:"nam", price:229000, shape:"shorts", mat:"Kaki mềm",
   desc:"Dài ngang gối, túi sâu, mặc đi biển hoặc đi cà phê.",
   colors:["Be", "Navy", "Xanh rêu"], sizes:["S", "M", "L", "XL"], stock:32,
   images:{ "Be":"p5-short-kaki-be.jpg", "Navy":"p5-short-kaki-navy.jpg", "Xanh rêu":"p5-short-kaki-reu.jpg" }},
  {id:"p6", name:"Áo thun crop Mềm", cat:"ao", gender:"nu", price:219000, shape:"tee", mat:"Cotton compact",
   desc:"Dáng lửng nhẹ, cổ tròn, hợp quần cạp cao.",
   colors:["Trắng", "Đen", "Be"], sizes:["S", "M", "L", "XL"], stock:35,
   images:{ "Trắng":"p6-croptop-trang.jpg", "Đen":"p6-croptop-den.jpg", "Be":"p6-croptop-be.jpg" }},
  {id:"p7", name:"Áo sơ mi Oversize Poplin", cat:"ao", gender:"nu", price:349000, shape:"shirt", mat:"Poplin cotton",
   desc:"Vai rơi, tay dài có thể xắn, mặc như áo khoác mỏng.",
   colors:["Trắng", "Xám", "Navy"], sizes:["S", "M", "L", "XL"], stock:38,
   images:{ "Trắng":"p7-somi-oversize-trang.jpg", "Xám":"p7-somi-oversize-xam.jpg", "Navy":"p7-somi-oversize-navy.jpg" }},
  {id:"p8", name:"Hoodie crop Lười", cat:"ao", gender:"nu", price:429000, shape:"hoodie", mat:"Nỉ da cá",
   desc:"Ngắn vừa, dày vừa, ấm mà không nặng.",
   colors:["Be", "Xám", "Xanh rêu"], sizes:["S", "M", "L", "XL"], stock:41,
   images:{ "Be":"p8-hoodie-crop-be.jpg", "Xám":"p8-hoodie-crop-xam.jpg", "Xanh rêu":"p8-hoodie-crop-reu.jpg" }},
  {id:"p9", name:"Quần ống rộng Culottes", cat:"quan", gender:"nu", price:379000, shape:"pants", mat:"Tuysi",
   desc:"Cạp cao, ống rộng, đứng form và rủ nhẹ.",
   colors:["Đen", "Be", "Xám"], sizes:["S", "M", "L", "XL"], stock:44,
   images:{ "Đen":"p9-culottes-den.jpg", "Be":"p9-culottes-be.jpg", "Xám":"p9-culottes-xam.jpg" }},
  {id:"p10", name:"Quần short Denim Basic", cat:"quan", gender:"nu", price:279000, shape:"shorts", mat:"Denim co giãn",
   desc:"Lưng cao, gấu lai tua nhẹ, dễ phối.",
   colors:["Navy", "Trắng"], sizes:["S", "M", "L", "XL"], stock:47,
   images:{ "Navy":"p10-short-denim-navy.jpg", "Trắng":"p10-short-denim-trang.jpg" }},
  {id:"p11", name:"Áo thun Baby tee Ôm", cat:"ao", gender:"nu", price:199000, shape:"tee", mat:"Cotton gân",
   desc:"Ôm nhẹ, co giãn tốt, dành cho ngày nóng.",
   colors:["Trắng", "Đen", "Xám"], sizes:["S", "M", "L", "XL"], stock:50,
   images:{ "Trắng":"p11-babytee-trang.jpg", "Đen":"p11-babytee-den.jpg", "Xám":"p11-babytee-xam.jpg" }},
  {id:"p12", name:"Quần tây Slim Công sở", cat:"quan", gender:"nam", price:419000, shape:"pants", mat:"Vải tuyết mưa",
   desc:"Ống đứng, ít nhăn, mặc cả ngày không bí.",
   colors:["Đen", "Navy", "Xám"], sizes:["S", "M", "L", "XL"], stock:53,
   images:{ "Đen":"p12-quantay-slim-den.jpg", "Navy":"p12-quantay-slim-navy.jpg", "Xám":"p12-quantay-slim-xam.jpg" }},
];
