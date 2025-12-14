const ttc = {
  manzil: "Davlatobot",
  moljal: "Tegen market ikkinchi qavat",
  kurslar: "It inglis tili rus tili ona tili koreys tili.",
  uquvchi: 1000,
  uqitivchilar: 30,
  "dars vaqt": "13:00 20:00",
};

// const { moljal, manzil, ...qolganqism } = ttc;
// console.log(moljal,manzil)
// console.log(qolganqism)

// function getData({ moljal, ...data }) {
//     console.log(moljal)
//     console.log(data)
// }
// getData(ttc)

// Json bu string malumot turi

let newJson = JSON.stringify(ttc);

let myobject = JSON.parse(newJson);

console.log(myobject, "obj");
console.log(newJson, "json");
