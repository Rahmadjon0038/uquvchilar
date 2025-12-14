// // // JAVASCRIPT OBJEKTLARI

// // //  { }  => object

// // const mashina = {
// //     rang: "qizil",
// //     model: "Toyota",
// //     yil: 2020,
// //     ishlamoqda: true
// // };

// // // objectni bir malumotini olish
// // // Dot notation (nuqta belgisi)

// // console.log(mashina.yil)

// // const talaba = {
// //     ismFamiliya: 'Azizbek Qodirov',
// //     yosh: 15,
// //     kurs: 3
// // }

// // console.log(`${talaba.ismFamiliya} yoshi ${talaba.yosh} Tatu ${talaba.kurs} kurs`)

// // // ------------------------------------------------

// // const ttc = {
// //     manzil: 'Davlatobot',
// //     moljal: 'Tegen market ikkinchi qavat',
// //     kurslar: "It inglis tili rus tili ona tili koreys tili.",
// //     uquvchi: 1000,
// //     uqitivchilar: 30,
// //     'dars vaqt': '13:00 20:00'
// // }

// // // Bracket notation (qavs belgisi) bilan yani  []
// // // let res = 'uqitivchilar'   // dinamik key yasash
// // // console.log(ttc[res])

// // console.log(ttc['dars vaqt'])

// // Object - bu JavaScript-da ma'lumotlarni saqlash va tartibga solishning asosiy usuli.
// // Object key-value juftliklaridan iborat bo'ladi.

// // const azizbek = {
// //     ism: 'Azizbek',
// //     telefon: '17 pro max',
// //     computer: 'Macbook pro',
// //     age: 16,
// //     fio: 'Qodirjanov',
// //     'hobby': 'fudbol korish',
// //     kunTartibi: {
// //         '6:00': 'Uygonaman',
// //         '8:00': 'Maktabda bolaman',
// //         '13:00': 'Maktab tugaydi'
// //     }
// // }

// // let tartib = azizbek.kunTartibi['6:00'];

// // console.log(azizbek['ism'], azizbek['kunTartibi'], tartib);

// // azizbek uygonaman  hammasi uygonaman

// // ------------------------------------  oct 4  ------------
// let phone = {
//     name: 'Samsung',
//     hotira: '256gb 8gb',
//     rangi: 'Qora',
//     narxi: '150$',

// }

// // object malumotni yangilash
// phone.narxi = '1200$'
// phone['name'] = 'Iphone 17 pro'

// //  yangi malumot qoshish
// phone.chegirma = '100$'
// phone.chegirma = 0

// phone.aga = {
//     ism: 'Sardor',
//     tel: '99-777-77-77'
// }

// // malumot o'chirish

// delete phone.name;
// delete phone.chegirma

// // console.log(phone)

// // --------------------------------
// // Object ichida funksiyalar ham bo'lishi mumkin - bular metodlar deyiladi.

// let hisoblash = {
//     a: 10,
//     b: 5,

//     //     . "this" KALIT SO'ZI
//     // =====================
//     // "this" - objektning o'ziga ishora qiladi.

//     sayhi: () => {
//         // console.log(this.a + this.b)
//         console.log(this)
//         // arraw funktionni ichida this ishlamaydi

//     },
//     ayirish: function () {
//         console.log(this.a + this.b)
//         // console.log(hisoblash.a - hisoblash.b)

//     }
// };

// hisoblash.sayhi()
// hisoblash.ayirish()

// ----------------------------------------------------

// this

// const obj = {
//     name: 'Jasur',
//     'job': {
//         'uning hobbisi': 'Bekorchilik',
//         cars:{
//             model:'bmw',
//             'color':'qora'
//         }
//     },
//     age: {
//         kurs: 'Matematike'
//     },
//     meningFunksiyam: function () {
//         console.log(this)
//     }
// }

// console.log(obj['job'].cars['color'])

// malumotl olish / Yangi usul (destructuring):

// let { name, age, kurs: { english } } = { name: 'Jasur', age: 12, kurs: { it: '15:00 - 17:00', english: '15:00 - 17:00' } }

// console.log(english)

// function getname({ name }) {
//     console.log(name)
// }

// getname({ name: 'Jasur', age: 20 })

// const { name } =  { name: 'Jasur', age: 20 }

// OBJECT DESTRUCTURING

// let phone = {
//     ism: 'Sardor',
//     'tel': '99-777-77-77',
//     getThis: function () {
//         return this
//     }
// }

// console.log(phone.getThis())

// let { ism } = { ism: 'Sardor', 'tel': '99-777-77-77', };

// console.log(ism)

// const nums = { a: 1, b: 2 }
// nums.s = 'salom'
// nums.d = "Alik"

// const { s, d } = nums

// delete nums.s
// delete nums.d

// console.log(s, d)

//  JSON BILAN ISHLASH

// ======================
// JavaScript Object Notation - ma'lumot almashish formati.

// JSON BU OBJECT YOKI ERRAYYNI MATN KORINISHI HISOBLANADI

// "{ 'ism': 'Ali', 'yosh': 25 }"  = > Json

// { "ism": "Ali", "yosh": 25 }  => objet

// let obj = { "ism": "Ali", "yosh": 25 };

// const mainJson = JSON.stringify(obj)
// // JSON.stringify({object}) = > bu object malumotimni Jsonga utkazib beradi

// // let mainJson = '{"ism":"Ali","yosh":25}'

// const mainObj = JSON.parse(mainJson)
// // JSON.parse({object}) = > bu json malumotimni yana objectga aylantirib beradi

// console.log(typeof mainObj)

// const obj = {
//     ism: 'Azizbek',
//     familiyasi: "Qodirjanov",
//     thisFunck: function ()  {
//         return this
//     }
// }

// console.log(obj.thisFunck().ism)

// ----------- 11 - oktabr ------------

let talaba = { ism: "Ali", yosh: 20, kurs: 2, "toloq malumot": "salom" };

// console.log(Object.keys(talaba))

// console.log(Object.entries(talaba))

console.log(Object.values(talaba));
