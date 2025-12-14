// // []  =>Array
// // Array bu javascripdagi malumot turi

// // index  bu malumotlarni joylashgan orni

// //           0         1      2   3
// // const arr = ["olma", "anor", 12, 34 ];

// // console.log(arr[0])
// // console.log(arr[3])


// let fruits = ['olma', 'bana','s', 'nok', 1, 2, 3, 4, 32456, 5, 2, 5, 3, 'sasa']

// // // yangilash
// // fruits[0] = 'yangi meva'
// // fruits[3] = 'xurmo'

// // // malumot qoshish
// // fruits.push(12334, 'salomat')


// // arrayda nechta elemetn borligini sanab beradi
// console.log(fruits[fruits.length - 1])


// 🔰 Array
// JavaScript Array — bu bir nechta qiymatlarni bitta o‘zgaruvchida saqlash imkonini beruvchi obyekt turi. Array ichidagi qiymatlar indekslar (raqamlar) orqali boshqariladi.


// const cars = [
//     "audi",
//     "toyota",
//     "damas"
// ];

// cars.push(123,'salom')

// console.log(cars)

// let res = 3

// console.log(cars[0].faol)

// if (cars[0].faol) {
//     console.log('faol')
// }
// else {
//     console.log('no faol')
// }


const cars = [

    "toyota",
    "damas"
];

// ✅ pop() — Oxirgi elementni o‘chiradI
// cars.pop()
// cars.pop()
// cars.pop()
// console.log(cars)


// console.log(cars[cars.length - 1])

// eng oxirgi malumotni olish
// console.log(cars.at(-2))




// --------------- arrayni qoshish ------------
// arr1 = [1, 2, 3]
// arr2 = [4, 5, 6]

// arr3 = ["salom", "alik", "nima gaplar"]
// // 
// conctat  bu arraylarni qoshish
// [1, 2, 3, 4, 5, 6]
// let fullarr = arr1.concat(arr2, arr3, { name: 'Taraqqiyot' })
// console.log(fullarr)

// console.log([['salom', 'alik'], 1, 2, 4][0][1])
// let miniarr = [ 'salom', 'alik' ]
// console.log(miniarr[1])

// let arr = [1, 2, 3]

// // console.log(Array.isArray(arr))  true || false

// if (Array.isArray(arr)) {
//     arr.push('salom')
//     console.log(arr)
//     // console.log('ha bu array ekan')
// }
// else {
//     console.log('array emas')
//     // console.log(arr[0])
// }


// 1 0 

// ----------------------------------

// console.log('A' == 'a')

// A  == 97
// A  == 65

// object arraylarni saqlanish manzili umumam boshqacha boladi

// console.log(1 == 1)

// console.log({} == {})

// console.log([1] == [1])

// ----------------  oct 16 -------------------


// har bir elementa murajat qilish

// const fruits = ['olma', 'uzum', 'nok', 'shaftoli', 'banana', 1];
// fruits.forEach((item, index) => {
//     console.log(`${index} - ${item} bor`)
// })


// har bir elementa murajat qilish va qayta ishlash
// fruits.map((item, index) => {
//     console.log(`${index} - ${item} bor`)
// })


// map va forEach  farqi
// let nums = [22, 2, 3]
// nums = nums.forEach((item) => item + 12)
// console.log(nums)

// forEach  return bolmaydi


// let nums = [22, 2, 3]
// nums = nums.map((item) => item + 100)
// console.log(nums)

// map da  return boladi

// ----------------------------- oct 18 ----------------------

// const people = [
//     {
//         name: "Ali Karimov",
//         age: 28,
//         job: "Dasturchi",
//         male: true,
//         phoneUz: "+998 90 123 45 67",
//         phoneRu: "+7 926 123 45 67"
//     },
//     {
//         name: "Zarina Yuldasheva",
//         age: 24,
//         job: "Grafik dizayner",
//         male: false,
//         phoneUz: "+998 91 234 56 78",
//         phoneRu: "+7 925 234 56 78"
//     },
//     {
//         name: "Javohir Abduvaliev",
//         age: 31,
//         job: "Shifokor",
//         male: true,
//         phoneUz: "+998 93 345 67 89",
//         phoneRu: "+7 917 345 67 89"
//     },
//     {
//         name: "Dilnoza Tursunova",
//         age: 28,
//         job: "Dasturchi",
//         male: false,
//         phoneUz: "+998 94 456 78 90",
//         phoneRu: "+7 918 456 78 90"
//     },
//     {
//         name: "Bekzod Ergashev",
//         age: 35,
//         job: "Haydovchi",
//         male: true,
//         phoneUz: "+998 95 567 89 01",
//         phoneRu: "+7 919 567 89 01"
//     },
//     {
//         name: "Malika Qodirova",
//         age: 28,
//         job: "Dasturchi",
//         male: false,
//         phoneUz: "+998 97 678 90 12",
//         phoneRu: "+7 915 678 90 12"
//     },
//     {
//         name: "Sherzod Nazarov",
//         age: 30,
//         job: "Injener",
//         male: true,
//         phoneUz: "+998 99 789 01 23",
//         phoneRu: "+7 916 789 01 23"
//     },
//     {
//         name: "Gulrux Oybekova",
//         age: 26,
//         job: "Marketolog",
//         male: false,
//         phoneUz: "+998 88 890 12 34",
//         phoneRu: "+7 914 890 12 34"
//     },
// ]

// people.forEach((item) => {
//     console.log('ism:', item.name)
//     console.log("Yoshi:", item.age)
//     console.log("kasbi:", item.job)
//     console.log("telefon raqami:", item.phoneUz)
// })

// filter bu malumotlari saralash uchun ishlatilinadi

// const filterdata = people.filter((item) => item.job == 'Dasturchi')
// const filterdata = people.filter((item) => item.age == 28)
// console.log(filterdata)



//  1. slice() — Kesadi, lekin asl arrayga ta’sir qilmaydi

// const fruits = ['olma', 'anor', 'nok', 'uzum', 'banana'];

// console.log(fruits.slice(1,3))
// console.log(fruits)


// 2. splice() — Kesadi yoki qo‘shadi va asl arrayga ta’sir qiladi
// const fruits = ['olma', 'anor', 'nok', 'uzum', 'banana'];
// console.log(fruits.splice(1, 4, 'salom',12))
// fruits.splice(1, 3)  // 1 - indexdan keyin 3 ta elementni oladi
// console.log(fruits)


// join(separator)
// array elementlarini qoshish 
// const fruits = ['olma', 'anor', 'nok', 'uzum', 'banana'];
// console.log(fruits.join(' '))

// split  matnnni arrayga aylantirish
// let ism = 'Azizbek-kamronbek-Mardobnek'
// console.log(ism.split('-'))

// let str = fruits.join()
// console.log(str.split(','))

// reverse()  array elementlarini teskarisiga aylantirish
// const nums = [9, 8, 7, 6]
// console.log(nums.reverse())


// let ism = "Mardonbek"
// let arrism = ism.split('')
// console.log(arrism.reverse().join(''))


// includes()  bu qidiriv  
// const nums = [9, 8, 7, 6]

// const fruits = ['olma', 'anor', 'nok', 'ananas', 'banana'];

// console.log(fruits.includes('nok'))  // array ichidan zilash agar bor bolsa true bolmasa false


// 🔎 find(callback) — Shartga mos birinchi elementni topadi
// const arr = [1, 20, 5, 4, 5000]
// const findNum = arr.find((item) => item > 10)
// console.log(findNum)


// sort()
// const fruits = ['olma', 'anor', 'nok', 'ananas', 'banana'];
// const nums = [22, 3, 46, 65, 4, 7658, 1, 4, 34, 35436]
// console.log(nums.sort((a, b) => b - a))


// console.log(fruits.sort((a, b) => a.localeCompare(b)))  // alifbo tartibi
// console.log(fruits.sort((a, b) => b.localeCompare(a)))  // alifboga teskari tartib


// let arr = [1, 2, 3, ['salom', 'alik', [22, 33]], 12234]
// // console.log(arr[3][2][0])
// console.log('old', arr)
// console.log('flat arr', arr.flat(2))   // flat() — nested (ichma-ich) arrayni bitta sathga tushiradi.



// const fruits = [
//     {
//         name: 'olma',
//         price: 10000
//     },
//     {
//         name: 'anor',
//         price: 15000
//     },
//     {
//         name: 'uzum',
//         price: 12000
//     },
//     {
//         name: 'banan',
//         price: 25000
//     },
//     {
//         name: 'nok',
//         price: 27000
//     },
// ]
// const result = fruits.filter((item) => item.price >= 15000)
// console.log(result)


// slice
// splice

// console.log(fruits.splice(2, 3, { name: "Mandarin" }))
// console.log(fruits, 'asl')



// let copyfruits = fruits.slice(2, 3)
// console.log(fruits, 'asl')
// console.log(copyfruits)



// split

// join
// const ism = 'Taraqqiy ot'
// console.log(ism.split(' '))    





// const fruits = [
//     {
//         name: 'nok',
//         price: 27000
//     },
//     {
//         name: 'anor',
//         price: 15000
//     },
//     {
//         name: 'olma',
//         price: 10000
//     },
//     {
//         name: 'uzum',
//         price: 12000
//     },
//     {
//         name: 'banan',
//         price: 25000
//     },
// ]

// let sorted = fruits.sort((a, b) => a.price - b.price)
// console.log(sorted)



// const people = [
//     {
//         name: "Zarina Yuldasheva",
//         age: 24,
//         job: "Grafik dizayner",
//         male: false,
//         phoneUz: "+998 91 234 56 78",
//         phoneRu: "+7 925 234 56 78"
//     },
//     {
//         name: "Javohir Abduvaliev",
//         age: 31,
//         job: "Shifokor",
//         male: true,
//         phoneUz: "+998 93 345 67 89",
//         phoneRu: "+7 917 345 67 89"
//     },
//     {
//         name: "Dilnoza Tursunova",
//         age: 22,
//         job: "Talaba",
//         male: false,
//         phoneUz: "+998 94 456 78 90",
//         phoneRu: "+7 918 456 78 90"
//     },
//     {
//         name: "Ali Karimov",
//         age: 28,
//         job: "Dasturchi",
//         male: true,
//         phoneUz: "+998 90 123 45 67",
//         phoneRu: "+7 926 123 45 67"
//     },
//     {
//         name: "Bekzod Ergashev",
//         age: 35,
//         job: "Haydovchi",
//         male: true,
//         phoneUz: "+998 95 567 89 01",
//         phoneRu: "+7 919 567 89 01"
//     },
//     {
//         name: "Malika Qodirova",
//         age: 27,
//         job: "O‘qituvchi",
//         male: false,
//         phoneUz: "+998 97 678 90 12",
//         phoneRu: "+7 915 678 90 12"
//     },
//     {
//         name: "Sherzod Nazarov",
//         age: 30,
//         job: "Injener",
//         male: true,
//         phoneUz: "+998 99 789 01 23",
//         phoneRu: "+7 916 789 01 23"
//     },
//     {
//         name: "Gulrux Oybekova",
//         age: 26,
//         job: "Marketolog",
//         male: false,
//         phoneUz: "+998 88 890 12 34",
//         phoneRu: "+7 914 890 12 34"
//     },
// ]

// const sorted = people.sort((a, b) => a.name.localeCompare(b.name))
// console.log(sorted)











// ----------------------------  oct 21 --------------------
