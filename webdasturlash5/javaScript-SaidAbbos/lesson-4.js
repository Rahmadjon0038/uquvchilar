// Data Types turlari
// JavaScript ma’lumot turlari ikkita asosiy guruhga bo‘linadi:

// 1 Primitive (Oddiy) Data Types
// Number – sonlar
// String – matnlar
// BigInt – juda katta sonlar
// Boolean – mantiqiy qiymatlar (true yoki false)
// null – bo‘sh qiymat
// undefined – qiymat berilmagan holat
// Symbol – unikal identifikator   kiradi

// 2 Non-Primitive (Murakkab) Data Types
// Object – { key: value } ko‘rinishidagi ma’lumotlar
// Array – [1, 2, 3, 4] kabi ro‘yxatlar
// Function – function() {} kabi funksiyalar

// 1 - Number
// let a = 122.2;
// let b = -12;
// console.log(typeof a);
// console.log(12 / 0);
Infinity;

// 2 - String
let text1 = "Hello";
let text2 = "World";
let fultext = text1 + " " + text2;

// string uzingligini topish uchun length ishlatilinadi
// console.log(text1.length); //5
// console.log(fultext);

// 3 BigInt (Katta sonlar)
// let son = 123456345678909876544567n;

// console.log(son + 1n);
// BigInt juda katta sonlarni saqlash uchun ishlatiladi. Oxirida n qo‘yilishi kerak.

// 4 Boolean (Mantiqiy qiymatlar)

// let isStudent = false;
// console.log(typeof isStudent);
// Boolean faqat ikkita qiymatga ega bo‘ladi:
// true (rost)
// false (yolg‘on)

// 5 Null (Bo‘sh qiymat)
// null – o‘zgaruvchiga hech qanday qiymat berilmaganligini bildiradi.

// let son = null;

// console.log(typeof son); // type object

// 6 Undefined (Qiymat berilmagan)
// undefined – o‘zgaruvchiga qiymat berilmaganligini bildiradi.

let son1;
// console.log(typeof son1);

// 7 Symbol (Unikal identifikator)
// let sym1 = Symbol("id");
// let sym2 = Symbol("id");
// console.log(sym1 == sym2);c

// NaN va isNaN tushuntirishi  // NAN

// console.log(0 / 0);
// isNaN  bu amalni bajarib bolishini tekshirish
// console.log(isNaN("salom" * 12));

// 2. Non-Primitive Data Types
// 1 Object (Obyekt)
// Obyekt – kalit-qiymat juftliklarini saqlash uchun ishlatiladi.

// let son = 30;
// 18  19 20  ...       28 29  30
// console.log(son >= 18 && son <= 30 && "yosh");

// let a = 0;
// let b = 11;
// let c = 2;
// console.log(
//   (a > b && a > c && a) || (b > a && b > c && b) || (c > a && c > b && c)
// );
