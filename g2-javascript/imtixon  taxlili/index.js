// 1 - savol
// console.log(typeof null);  // object

// 2- savol
// console.log("5" - 2); // 3

// 3- savol
// console.log(Boolean("false"));

// 4- savol  nulish
// let x;
// console.log(x ?? "salom");

// 5- savol  nulish

// console.log(typeof []);

// 6- savol  nulish

// console.log(isNaN("salom" / 2));

// 7- savol  nulish

// console.log(Boolean(false));
// console.log("5" * "2");

// null;
// ("0");
// ("false");
// // []
// if ("0") {
//   console.log("rost");
// } else {
//   console.log("yolgon");
// }

// console.log(0 == false);

// function tricky(a, b) {
//   return a == b ? "Yes" : "No";
// }

// console.log(tricky([], 0));
// console.log(tricky("", 0));
// console.log(tricky(false, 0));

// function add(a, b = 5) {
//   return a + b;
// }

// console.log(add(10));
// console.log(add(10, undefined));
// console.log(add(10, null));

// function randomNumber() {
//   return Math.floor(Math.random() * 10);
// }
// console.log(randomNumber());

// function addText(text) {
//   const el = document.createElement("p");
//   el.textContent = text.toUpperCase();
//   document.body.append(el);
// }
// addText("hello world");

// let i = 0;
// const interval = setInterval(() => {
//   console.log(i);
//   i++;
//   if (i > 2) clearInterval(interval);
// }, 1000);

// const nums = [1, 2, 3];
// const squares = nums.map((n) => n ** 2);
// console.log(squares);

// const user = { name: "Ali", age: 20 };
// const { name, age } = user;
// console.log(name, age);

// const arr1 = [1, 2];
// const arr2 = [3, 4];
// const combined = [...arr1, ...arr2];
// console.log(combined);

// const obj1 = {a: 1, b: 2};
// const obj2 = {...obj1, c: 3};
// console.log(obj2);

// function greet(name = "Guest") {
//   return "Hello " + name;
// }
// console.log(greet());
// console.log(greet("Ali"));

// function salomlashish(salom, ism = "Mehmon") {
//   return salom + " " + ism;
// }
// console.log(salomlashish("Salom"));
// console.log(salomlashish("Hi", "Ali"));

// console.log(5 == "5");
// console.log(5 === "5");

// let a = 5;
// console.log(a++);
// console.log(++a);

// console.log(Math.floor(4.9));
// console.log(Math.ceil(4.1));

let x = 5;
let y = 10;
console.log(x > 3 && y < 15);
console.log(x > 10 || y === 10);
