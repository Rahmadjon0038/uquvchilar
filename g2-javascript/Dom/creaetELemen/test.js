const card = document.createElement("div");
card.className = "card";

const h1 = document.createElement("h1");
h1.textContent = "salom";
card.append(h1);

document.body.append(card);

let users = [{ name: "Azizbek" }, { name: "Abdulaziz" }];

users.forEach((item) => {
  const user = document.createElement("h2");
  user.textContent = item.name;

  document.body.append(user);
});
