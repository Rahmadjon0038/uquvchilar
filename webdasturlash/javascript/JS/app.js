// let son = '12'
// let soz = 12
// console.log(typeof String(soz))
// console.log(typeof +son)

// let son = '12'
// console.log(son / 13)
// true  1
// false  0

// console.log(true + false)
// console.log(Number("abc"))
// console.log(Number(true));   

// console.log(Number(false));
// console.log(Boolean(' '));

// let a = 12
// // a = a + 1
// a += 1


// console.log(a)
// !  not inkor
// && end va mantiqiy kopaytirish
// || or yoki mantoriq qoshish

// 0 null undefined false ''  === false

// console.log(' ' && 'salom')



// ??  Nulish

// console.log(undefined ?? 'malumot kelmoqda')
// console.log(null ?? 'salom')

// ====================================
// IF && ELSE
// let shart = 0
// if (shart >= 16) {
//     console.log('siz pasport ola olasiz')
// }
// else if (shart <= 0) {
//     console.log('malumot xato son 0 dan katta bolsin')
// }
// else {
//     console.log('nomalum xatolik')
// }

// let qiymat = 1
// switch (qiymat) {
//     case 1:
//         // amal
//         break;
//     case variant2:
//         // amal
//         break;
//     default:
//     // boshqa holat
// }

// let qiymat = 'salom'
// switch (qiymat) {
//     case 1:
//         console.log('lagmon narxi 20000')
//         break
//     case 2:
//         console.log('osh narxi 25000')
//         break
//     default:
//         console.log('malumot xato')
// }



// # ❔ JavaScript: Ternary Operator `? :` 
let ism = "Kamron";
let natija = ism == 'Jasur' ? 'jasur ekan' : ism == 'Kamron' ? "kamron ekan" : "Mehmon";
console.log(natija);
// ism ? console.log(ism) : console.log('ism yoq')