// JavaScript ma’lumot turlari ikkita asosiy guruhga bo‘linadi:
// oddiy malumot turlari 
//  Primitive turlarga quyidagilar kiradi:
// Javascriptda malumot turlari   7 ta
// 1  string  => matn
// 2 number =>  sonlar
// 3  boolen  => mantiqiy malumot turi true false yani rost va yolgon
// 4  bigint   =>  juda katta sonlar uchun 
// 5  null  =>  bo'sh qiymat 
// 6     undifinet  =>  aniqlanmagan 
// 7 symbol  => unikal yani bir biriga uxshamaydigan malumot


// Non-Primitive turlarga quyidagilar kiradi:
// 1 - object
// 2 - array
// 3 - function 

// -------------------------------
// console.log(typeof true)

// console.log(typeof 123456789012345678901234567890n)


// jsda uzgaruvchilar


// uzgaruvchi elon qilish uchun   let kalit so'zdan foydalanamiz

let matn = "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Omnis nulla cumque in tenetur molestias iusto consequuntur, hic porro magnam est adipisci eaque architecto deleniti dolor reiciendis, nemo autem minima fugiat!"

// uzgaruvchini qiymatini yanglish uchun  (uzgaruvchi nomi = yangi qiymat)
// matn = 12

// matn = 'salom'

// console.log(matn)


// let a = null  // bosh qiymat yuklash
// let b;


// console.log(typeof a)  // type  object
// console.log(typeof b)   // undifinet


// = , ==,  ===

// =   > uzlashtirish

let a = 'salom'

console.log(12 == '12')  // true type tekshirmaydi
console.log(12 === '12')  //  type false  typeniham tekshiradi   nummer  teng emas string