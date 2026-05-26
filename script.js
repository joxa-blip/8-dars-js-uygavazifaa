let odam = {
    ism: ['azamat', 'sardor', 'oqil', 'xojakbar']
};
console.log(odam.ism);
alert("Boshlanishida Arrayning uzunligi: " + odam.ism.length);
let ochirishgaRuxsat = confirm("Siz arrayingizdan ma'lumotlarni olib tashlamoqchimiz?");
if (ochirishgaRuxsat) {
    odam.ism.pop();
} else {
    console.log("O'chirish rad etildi.");
}
alert("Arrayning uzunligi: " + odam.ism.length);
console.log(odam.ism);