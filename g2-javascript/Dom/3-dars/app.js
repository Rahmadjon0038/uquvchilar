const container = document.getElementById("container");
const design = document.getElementById("design");

design.textContent = " desing";

// design.onclick = () => {
//   container.setAttribute("class", "design");
//   console.log(container);
//   console.log("salom");
// };

// console.log(container);

const H1 = document.createElement("h1");
H1.textContent = "salom";

H1.setAttribute("class", "design");
console.log(H1);

container.append(H1);

console.log(container);
