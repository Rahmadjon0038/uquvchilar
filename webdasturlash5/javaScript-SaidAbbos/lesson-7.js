// function
// bu malumum bir kodlar jamlanmasi  biz uni dastur davomida qayta qayta ishlata olamiz

// funksiyani 3 xil turi bor
// 1 -   function expression
// function salomBer() {
//     // tanasi
// }

// 2 - function decloration

// const salomber = function () {
// tanasi
// };

// 3  arrow function
// const salomber = () => {//tanasi};

// -------------------------------------------------

// function sayHi(ism, yosh = "yosh kiritilmagan") {
//   console.log("ism:", ism);
//   //   console.log("yoshi:", yosh ?? "malumot kiritilmagan");
//   console.log("yoshi:", yosh);
// }

// // sayHi("Saidabbos", 12);

// const qoshish = (a, b, amal) => {
//   if (amal == "+") {
//     console.log("yigindi=>", a + b);
//   } else if (amal == "-") {
//     console.log("ayirma=>", a - b);
//   } else if (amal == "*") {
//     console.log("ko'paytma=>", a * b);
//   } else if (amal == "/") {
//     console.log("bo'linma=>", a / b);
//   } else if (amal == "**") {
//     console.log(`${a} ning ${b} darajasi ${a ** b}`);
//   } else {
//     console.log(
//       "bunday matematetik amal mavjud emas siz  +,-,*,/,**. yuborishingiz mumkin"
//     );
//   }
// };

// qoshish(12, 3, "/");

// const ikkilangan = (a, b) => {
//   console.log(a + b);
// };

// ikkilangan(3, 4);

// 1. Son qabul qilib, uni 2 ga ko‘paytirib qaytaradigan funksiya yozing.

// double(5) → 10

// 2. Ikki son qabul qilib, ularning yig‘indisini qaytaradigan funksiya yozing.
// 3. Son qabul qilib, juft yoki toqligini qaytaradigan funksiya tuzing.

// evenOrOdd(7) → "toq"

// 4. Foydalanuvchining ismini qabul qilib, “Salom, <ism>” matnini qaytaradigan funksiya.
// 5. Uchta son qabul qilib, ularning eng kichigini qaytaradigan funksiya.

// 6. Son qabul qilib, 1 dan shu songacha bo‘lgan sonlarni ekranga chiqaradigan funksiya (for bilan).
// 7. Son qabul qilib, uning faktorialini hisoblaydigan funksiya yozing.

// factorial(5) → 120

// 8. Ikki son qabul qilib, ular orasidagi barcha sonlarni ekranga chiqaradigan funksiya.
// 9. Berilgan son musbat, manfiy yoki nol ekanligini aniqlaydigan funksiya.
// 10. Son qabul qilib, shu sonning darajasini hisoblaydigan funksiya.

// pow(2, 4) → 16

// 11. Ikki son qabul qilib, ular orasidagi faqat juft sonlarni chiqaradigan funksiya.
// 12. Foydalanuvchi kiritgan sozni 10 marta ekranga chiqaradigan funksiya.
// 13. Son qabul qilib, shu songacha bo‘lgan barcha toq sonlar yig‘indisini qaytaradigan funksiya.

// const fact = (n) => {
//   let summa = 1;
//   for (let i = 1; i <= n; i++) {
//     summa *= i;
//   }

//   console.log(summa);
// };

// fact(2);

// const myFunc = (a) => {
//   if (a > 0) {
//     console.log("musbat");
//   } else if (a < 0) {
//     console.log("manfiy");
//   } else {
//     console.log("0");
//   }
// };

// myFunc(2);

// const daraja = (n) => {
//   console.log(n ** 3);
// };

// daraja(3);

// 11. - masala
// function ikkitason(a, b) {
//   for (let i = a; i <= b; i++) {
//     if (i % 2 == 0) {
//       console.log(i);
//     }
//   }
// }

// ikkitason(1, 12);

// 13.masala

// function toqson(a, b) {
//   let sum = 0;

//   for (let i = a; i <= b; i++) {
//     if (i % 2 !== 0) {
//       sum += i;
//     }
//   }

//   console.log("toq sonlar yigindisi", sum);
// }

// toqson(1, 4);
