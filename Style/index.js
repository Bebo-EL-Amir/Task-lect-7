let alMerath = +prompt("ادخل قيمة الميراث");
let boys = +prompt("ادخل عدد الابناء الذكور");
let girls = +prompt("ادخل عدد الابناء الاناث");

let totalMerath = (boys * 2) + girls;
let nsibBoys = (alMerath * 2) / totalMerath;
let nsibGirls = alMerath / totalMerath;

// عرض النتائج على الصفحة
document.getElementById("total").textContent = "اجمالي الميراث قبل التوزيع: " + alMerath;
document.getElementById("boy").textContent = "نصيب الولد من الميراث = " + nsibBoys;
document.getElementById("girl").textContent = "نصيب البنت من الميراث = " + nsibGirls;