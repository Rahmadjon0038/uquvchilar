const title = document.getElementById("title");
const input = document.getElementById("input");
const open = document.getElementById("open");
const close = document.getElementById("close");

title.setAttribute("class", "card");

open.onclick = () => {
  input.type = "text";
};

close.onclick = () => {
  input.type = "password";
};

console.log(input);

const images = document.getElementById("images");

document.addEventListener("keydown", (param) => {
  if (param.key == "j") {
    images.setAttribute(
      "src",
      "https://images.unsplash.com/photo-1526779259212-939e64788e3c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8ZnJlZSUyMGltYWdlc3xlbnwwfHwwfHx8MA%3D%3D&fm=jpg&q=60&w=3000"
    );
  } else if (param.key == "x") {
    images.removeAttribute("src");
  }
});

// ---------------------

const H1 = document.createElement("h1");
H1.textContent = "Js dan yaralgan h1";

H1.setAttribute("id", "jsh1");
H1.className = "SSSS";

document.body.append(H1);

console.log(H1);
