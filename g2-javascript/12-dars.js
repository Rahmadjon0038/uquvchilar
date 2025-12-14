// Math | JavaScript

// JavaScript’ning Math obyektidagi metodlar matematik hisob-kitoblar uchun ishlatiladi. Ular global obyekt bo‘lib, to‘g‘ridan-to‘g‘ri ishlatiladi (Math. bilan boshlanadi).

// method bu javascript funksiyalari

// 1 - method  abs() = modul

// | -4 | = 4
// | -3 | = 3

// console.log(Math.abs(2))

// 2 - round  Math.round(x) = oddiy yaxlitlash

// 2.3 = 2
// 2.6 = 3

// console.log(Math.round(2.3))  // 2
// console.log(Math.round(2.7))  // 3

// 3 - floor  Math.floor(x) = past yaxlitlash

// 2.3 = 2
// 2.9 = 2
// console.log(Math.floor(2.9))

// 4 - ceil  Math.ceil(x) = past yaxlitlash

// console.log(Math.ceil(2.1))

// 5  Math.trunc(x)
// Kasr qismini olib tashlaydi

// console.log(Math.trunc(2.765555))

// 6 Math.random()
// 0 va 1 orasida tasodifiy son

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

// let randomnum = Math.random() * 10

// let res = Math.trunc(randomnum)

// console.log(people[res])

// const arr = [3, 5const arr = [3, 5, 3, 6, 7, 3, 2, 11]

// console.log(Math.min(...arr))

// console.log(Math.max(3, 5, 3, 6, 7, 3, 2, 11)), 3, 6, 7, 3, 2, 11]

// console.log(Math.min(...arr))

// console.log(Math.max(3, 5, 3, 6, 7, 3, 2, 11))

//
// let son = 12.4567890;
// console.log(Math.trunc(son))

// console.log(Math.trunc(Math.random()*30))

let arr = [33, 1, 2, 3, 5, 7, 8, 4, 7];
// ...
// console.log([...arr, "salom"]);

// console.log(33,1,2,3,5,7,8,4,7)

// console.log(Math.max(...arr));

// -----------------oct -------------

// Math.pow() => bu  sonning darajasi
// console.log(Math.pow(4, 5));

// Math.sign(x) => Son musbat, manfiy yoki 0 ekanligini aniqlaydi

// console.log(Math.sign(-2))

// let son = 0;
// if (Math.sign(son) == 1) {
//   console.log("son musbat");
// }
// else if(Math.sign(son) == -1){
//     console.log('son manfiy')
// }
// else{
//     console.log('0')
// }

// 5 = 5
// console.log(Math.sqrt(27))  => kvadrat ildiz

// console.log(Math.cbrt(27)) => kub oldiz

// STRING

// let parol = '12456';

// 1 - length  bu matnda enchta belgi borligini sanab beradi
// console.log(parol.length);

// if (parol.length <= 6) {
//   console.log("parol kamida 6 ta belgi bolishi kerak");
// }
// else{
//     console.log('tizimga kirildi')
// }

// let text  = 'salom'
// console.log(text.at(-1))

// .toUpperCase() =>    bu matnni katta harflarda qiladi
// console.log('salom'.toUpperCase())  //res = SALOM
// console.log('SaloM'.toLowerCase())  //res = salom

// let ism = "abdulaziz"; ///Abdulaziz
// console.log(ism.charAt())  // birinchi harfani ajratib oladi
// console.log(ism.slice(2, 5));

// const boshharf = ism.charAt().toUpperCase();
// let qolganqism = ism.slice(1);
// let toliqIsm = boshharf + qolganqism;

// console.log(toliqIsm)

// -------------------- 25 otc --------------------------

// .includes(str)  => bu matn ichidan qidirish
// let matn = "Men taraqqiyotda dasturlashni orgnayapman";

// console.log(matn.includes('orgnayapman'))   // true  yoki false

// .endsWith(str)  => bu matn oxiri nima bilan tugashini tekshirish

const people = [
  {
    name: "Ali Karimov",
    age: 28,
    job: "Dasturchi",
    male: true,
    phone: "+998 90 123 45 67",
  },
  {
    name: "Zarina Yuldasheva",
    age: 24,
    job: "Grafik dizayner",
    male: false,
    phone: "+7 91 234 56 78",
  },
  {
    name: "Javohir Abduvaliev",
    age: 31,
    job: "Shifokor",
    male: true,
    phone: "+998 93 345 67 89",
  },
  {
    name: "Dilnoza Tursunova",
    age: 22,
    job: "Talaba",
    male: false,
    phone: "+7 94 456 78 90",
  },
  {
    name: "Bekzod Ergashev",
    age: 35,
    job: "Haydovchi",
    male: true,
    phone: "+998 95 567 89 01",
  },
  {
    name: "Malika Qodirova",
    age: 27,
    job: "O‘qituvchi",
    male: false,
    phone: "+7 97 678 90 12",
  },
  {
    name: "Sherzod Nazarov",
    age: 30,
    job: "Injener",
    male: true,
    phone: "+998 99 789 01 23",
  },
];
// let fio = "Sattarova";

// console.log(fio.endsWith("ova"));  // bu mant oxirini nima bilan tugaganini tekshirish

// const result = people.filter((item) => item.name.endsWith("va"));
// console.log(result);

// endsWith()  => mant boshi  nima bilan boshlanishini tekshirish

// const result = people.filter((item) => item.phone.startsWith("+7"));
// console.log('rus foydalanuvchilar',result)

// .padEnd(count, value)
// console.log("salom".padEnd(122,'.'));

// .padStart(count, value)
// console.log("22".padStart(25, ".").padEnd(30, "."));
// console.log();

// let email = "Sattarovkamron4@gmail.com";
// // r************@gmail.com

// console.log(email.indexOf("@"));

// let bosh = email.charAt();
// let oxiri = email.slice(email.indexOf("@"));
// let result = bosh.padEnd(12, "*") + oxiri;
// console.log(result);

// let parol =   "  bu maxfiy parol"
// ijod
// console.log(parol)  //  bumaxfiyparol

// let password = "  parol1234  ";
// let res =  password.trim()  // matn boshida va oxiridan bosh joylarni olib tashlash
// console.log(res)

// repeat('salom'.repeat(count))  => biz bergan matnni birnecha marta takrorlash
// console.log('salom '.repeat(12))

// replace(‘soz’,”replase”)  // bu matn ichidagi birinchi topilgan elementni almashtirish

// let ball = "siz 2 - mart kuni 2 baxo oldingiz";

// console.log(ball.replace("2", "5"));

// console.log(ball.replaceAll("2", "5"));

// salom  []  salom  []  sash

// let res = eval("12" * "12")
// console.log(res)
