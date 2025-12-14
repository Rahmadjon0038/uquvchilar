// 1 - localStorage dan malumot olish 'oqish

let data = localStorage.getItem("name") || "malumot mavjud emas";
console.log(data);

// 2 - malumot yozish
localStorage.setItem("model", "Malibu 2 versiyasi");
console.log(localStorage.getItem("model"));

// 3 -  malumotni delete qilish
localStorage.removeItem("model");

// 4 - barcha  malumotni tozlash
localStorage.clear();

const mydata = document.getElementById("malumot");
mydata.textContent = data;

// --------------=-------------

// localStoragega object yoki array saqlash

localStorage.setItem(
  "obj",
  JSON.stringify({ name: "damas", korinishi: "Bolka non" })
);

const objectdata = JSON.parse(localStorage.getItem("obj"));
console.log(objectdata);

const arr = ["olma", "anor", "nok", "11", 33];
localStorage.setItem("fruits", JSON.stringify(arr));

const getFuruits = JSON.parse(localStorage.getItem("fruits"));
console.log(getFuruits);

localStorage.setItem("mantiqiy", false);
const getMantiqiy = JSON.parse(localStorage.getItem("mantiqiy"));
console.log(getMantiqiy);
console.log(true);

console.log(Boolean("true"));
