// // JavaScriptda Funksiyalar
// // Funksiyalar nima?
// // Funksiya — bu ma'lum bir vazifani bajarish uchun yozilgan kod blokidir. U kodni tartibli, qisqa va qayta ishlatishga yaroqli qiladi. Funksiyalar bir nechta qator kodni bir joyga jamlaydi va kerak bo‘lganda uni qayta-qayta chaqirish imkonini beradi.



// // function ni 3 xil usulda elon qilish mumkin;
// // 1 - function decloratin
// // 2 function expression
// // 3 arrow function


// // function salomber(test = "Nomalum inson") {
// //     console.log(test, 'salom')
// // }

// // salomber('Kamronbek')
// // salomber()


// // 2. Parametrli funksiya
// // Funksiyaga ma'lumot uzatish uchun parametrlar qo‘shiladi:
// // function ismniEslat(ism) {
// //     console.log("Salom, " + ism + "!");
// // }

// // ismniEslat("Ali"); 
// // ismniEslat("O‘ktam"); 


// // function salomber(test = "Nomalum inson") {
// //     console.log(test, 'salom')
// // }

// // salomber('Kamronbek')
// // salomber()


// // function salomber(name = "Nomalum inson", yosh = 100, hobby = 'Bekorchilik') {
// //     console.log(`${name} ${yosh} da, hobby ${hobby}`)
// // }

// // salomber('Kamronbek', 17, 'Fudbol')


// // function sayhi(ism, nimadur, yosh = 'default parametr') {
// //     console.log('ism', ism)
// //     console.log('yosh', yosh)
// // }
// // sayhi('Kamronbek', 1, 17)

// // ---------------------------------------------------


// // function ni 3 xil usulda elon qilish mumkin;
// // 1 - function decloratin
// // 2 function expression
// // 3 arrow function




// // JavaScriptda Funksiyalar
// // Funksiyalar nima?
// // Funksiya — bu ma'lum bir vazifani bajarish uchun yozilgan kod blokidir.
// // 
// //  U kodni tartibli, qisqa va qayta ishlatishga yaroqli qiladi. 
// // 
// // Funksiyalar bir nechta qator kodni bir joyga jamlaydi va kerak bo‘lganda uni qayta-qayta chaqirish imkonini beradi.


// // yosilishi
// // function salober () {

// // }


// // function getname(ism = 'Ismingizni kiriting!') {
// //     console.log('Salom', ism)
// // }

// // let ism = "Nasimjon"
// // getname(ism)
// // getname('Karimillo')

// // function agecalc(ism, hozir, tugulgan) {
// //     let age = hozir - tugulgan
// //     console.log(`Salom ${ism} siz ${age} yoshdasiz`)
// // }


// // agecalc("Kamronbek", 2025, 2010)
// // agecalc("Mardonbek", 2025, 2008)


// // hi()

// // function hi() {
// //     console.log('salom')
// // }

// // hi()
// // const hi = function () { 
// //     console.log('salom')
// // }


// const hisob = (son) => {
//     let natija = son + 1
//     console.log(natija)
//     return natija  // bu funksiyani uziga qiymat qaytarish
// }

// let yigindi = hisob(12) + 3 
// console.log(yigindi)


// function salomber(ism){
//     console.log(ism = 'Salom')
// }


// salomber(ism)







// function salomber(name = "Nomalum aka"){
//     console.log(name, 'salom')
// }

// salomber("azizbek")
// // salomber()


// 1

function salomber1() {
    console.log('salom')
}

salomber1()

const salomber2 = function(){
    console.log('salom')
}
salomber1()

const salomber3 = () => {
    console.log('salom')
}
salomber1()
