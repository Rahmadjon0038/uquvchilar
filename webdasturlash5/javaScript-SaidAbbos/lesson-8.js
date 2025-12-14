// Object
// {} => ko'rinishi

let dinamikKey = "full name";

let obj = {
  username: "Saidabbos",
  bio: "hayot qiyinchiliklari otkinchidir sen ularga kulib boq",
  age: "14",
  "full name": "Saidabbos Xabibullayev",
};

// 1 - usul . bilan malumot olish
console.log("salom", obj.username);
console.log("biosi", obj.bio);
console.log("biosi", obj.age);

// 2- [] malumot olish
// console.log(obj["username"]);

// console.log(obj[dinamikKey]);

// let obj = {
//   id: 1,
// };

// malumot qoshish
// obj.username = "Humoyun";
// obj.age = 13;

// malumotni yangilash
// obj.age = 14;

// // malumot uchurish
// delete obj.id;

// console.log(obj);

// let obj = {
//   id: 1,
//   name: "Humoyun",
//   age: 14,
//   price: 100000,
// };

// distructure  object ichiga  . yoki [] bilan kirmasdan malumot olish
// let { name, id } = { id: 1, name: "Humoyun" };

// console.log(id, name);

// function getname({ name, ...c }) {
//   console.log(name, c);
// }

// getname({ id: 1, name: "Humoyun", age: 14, price: 100000, year: 2011 });

// let user = { id: 1, name: "Humoyun", age: 14 };

//  id: 1, name: "Humoyun", age: 14
// console.log({ ...user, price: 1099, age: 100 });

// let user = {
//   name: "Karimjon",
//   age: 48,
//   children: {
//     name: "Jamshid",
//     kasbi: "blogger",
//     maqsadi: "bemaqsad",
//   },
// };

// console.log(user.children.maqsadi);
// const {
//   name,
//   children: { kasbi },
// } = user;
// console.log(name, kasbi);

// let obj = {
//   id: 1,
//   name: "Karimjon",
//   age: 25,
//   card: "Uzcard",
//   cardnumber: "8600 0605 2144 1122",
// };

console.log(Object.keys(obj)); //[ 'id', 'name', 'age', 'card', 'cardnumber' ]

console.log(Object.values(obj)); // [ 1, 'Karimjon', 25, 'Uzcard', '8600 0605 2144 1122' ]

// Object.keys(obj).forEach((item) => {
//   console.log(obj[item]);
// });
