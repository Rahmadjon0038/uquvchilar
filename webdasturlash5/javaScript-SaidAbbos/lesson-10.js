// Array  bu bir uzgaruvchi orqali bir nechta qiymatlarni saqlaydi
// let fruit = "olma";
// array yaratish uchun [] foydalanamiz
// ----------// 0       1        2
// let fruits = ["olma", "banan", "nok", "uzum"];
// // console.log(fruits[fruits.length - 2]);
// console.log(fruits.at(-2));\
//malumot qoshish
// fruits.push("salom", "salom1");

// array boshiga elemet qoshish
// fruits.unshift(12, 1);
// update qilish
// fruits[0] = "yangi 12";

// delete qilish
// fruits.pop();

// console.log(fruits);

// const arr = [
//   2,
//   1,
//   "salom",
//   { name: "Jasur" },
//   function () {
//     console.log("salom array");
//   },
// ];

// console.log(arr[4]());

// let nums = [2, 3, 53, -2, 2, 5, 6, 3, 2, 4, 2, 1, 3, 4];
// sort()  => bu malumotlarni tartiblash
// nums = nums.sort((a, b) => b - a);
// console.log(nums);

// let usernames = [
//   "Mubasher",
//   "alisher",
//   "zoikirjon",
//   "botir",
//   "karimjon",
//   "shoxjahon",
// ];

// usernames = usernames.sort((a, b) => a.localeCompare(b));
// console.log(usernames);

// for (let i = 0; i <= usernames.length - 1; i++) {
//   console.log("Salom", usernames[i]);
// }

// let nums = [
//   0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
// ];

// let juftsonlar = [];
// let toqsonlar = [];
// for (let i = 0; i <= nums.length - 1; i++) {
//   if (i % 2 == 0) {
//     juftsonlar.push(i);
//   } else {
//     toqsonlar.push(i);
//   }
// }

// console.log("juft sonlar", juftsonlar);
// console.log("toq sonlar", toqsonlar);

// -------------------------------- Dec 13 ------------------------
// concat()  arrayni arrayga qoshish

let num1 = [1, 2, 3];
let num2 = [4, 5];

console.log(num1.concat(num2, "salom", ["olma", "anor"]));

let usernames = [
  "Mubasher",
  "alisher",
  "zoikirjon",
  "botir",
  "karimjon",
  "shoxjahon",
];

// forEach(callback) — Har bir element uchun amal bajaradi
// usernames.forEach((chala, index) => {
//   console.log(index + 1, "salom", chala);
// });

//  map(callback) — Yangi array qaytaradi

// let newusers = usernames.map((item) => {
//   return item + " Student";
// });

// console.log(newusers);

// for (element of usernames) {
//   console.log(element);
// }
// for (i in usernames) {
//   console.log(i);
// }
// shift() — Boshidagi elementni o‘chiradi
// usernames.shift();

// console.log(usernames);

// filter(callback) — Shartga mos elementlardan yangi array

// let arr = [2, 3, 4, 5, 6, 7, 2, 3, 4, 5, 6, 32, 54, 677, 6, 543];
// let newArr = arr.filter((item) => item == 6);
// console.log(newArr);

const people = [
  {
    name: "Ali Karimov",
    age: 28,
    job: "Dasturchi",
    male: true,
    phoneUz: "+998 90 123 45 67",
    phoneRu: "+7 926 123 45 67",
  },
  {
    name: "Zarina Yuldasheva",
    age: 24,
    job: "Grafik dizayner",
    male: false,
    phoneUz: "+998 91 234 56 78",
    phoneRu: "+7 925 234 56 78",
  },
  {
    name: "Javohir Abduvaliev",
    age: 31,
    job: "Shifokor",
    male: true,
    phoneUz: "+998 93 345 67 89",
    phoneRu: "+7 917 345 67 89",
  },
  {
    name: "Dilnoza Tursunova",
    age: 42,
    job: "Dasturchi",
    male: false,
    phoneUz: "+998 94 456 78 90",
    phoneRu: "+7 918 456 78 90",
  },
  {
    name: "Bekzod Ergashev",
    age: 35,
    job: "Haydovchi",
    male: true,
    phoneUz: "+998 95 567 89 01",
    phoneRu: "+7 919 567 89 01",
  },
  {
    name: "Malika Qodirova",
    age: 27,
    job: "O‘qituvchi",
    male: false,
    phoneUz: "+998 97 678 90 12",
    phoneRu: "+7 915 678 90 12",
  },
  {
    name: "Sherzod Nazarov",
    age: 30,
    job: "Injener",
    male: true,
    phoneUz: "+998 99 789 01 23",
    phoneRu: "+7 916 789 01 23",
  },
  {
    name: "Gulrux Oybekova",
    age: 26,
    job: "Marketolog",
    male: false,
    phoneUz: "+998 88 890 12 34",
    phoneRu: "+7 914 890 12 34",
  },
];

// let users = people.filter((item) => !item.male);
// console.log(users);

// let arr = [1, 2, 3];
// console.log(arr.join("-"));

// let text = "salom men ttc da oqiyman";
// console.log(text.split(" "));

// find(callback) — Shartga mos birinchi elementni topadi

// let user = people.find((item) => item.job == "Dasturchi");
// console.log(user);

// includes(value)
// Qiymat bor-yo‘qligini tekshiradi

// let fruist = ["olma", "anor", "nok", "uzum"];
// console.log(fruist.includes("anor"));

// Revers
// e()
// Arrayni teskari qiladi
// console.log(fruist.reverse());

// flat(depth)
// Ichma-ich arraylarni tekislaydi

// const arr = [1, [2, [3, ["salom"]]]];
// console.log(arr[1][1][0]);
// console.log(arr.flat(3));
