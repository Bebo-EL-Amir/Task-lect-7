let alMerath = +prompt("ادخل قيمة الميراث");
let boys = +prompt("'ادخل عدد الاابناء 'الذكور");
let girls = +prompt("'ادخل عدد الاابناء 'الاناث");

let totalMerath = (boys * 2) + girls;
let nsibBoys = (alMerath * 2) / totalMerath;
let nsibGirls = (alMerath / totalMerath);

console.log("اجمالي الميراث قبل التوزيع: " + alMerath);
console.log("نصيب الولد من الميراث = " + nsibBoys);
console.log("نصيب البنت من الميراث = " + nsibGirls);



