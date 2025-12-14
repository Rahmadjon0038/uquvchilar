const select = document.getElementById("select");
const selectbox = document.querySelector(".selectbox");
const icon = document.querySelector(".icon");
const selected = document.getElementById("selected");
const options = [
  {
    title: "Uzbekiston",
  },
  {
    title: "Russia",
  },
  {
    title: "Xitoy",
  },
  {
    title: "America",
  },
];
selectbox.onclick = () => {
  console.log("salom");
  console.log(selectbox);
  selected.classList.toggle("openselected");
  icon.style.transform = "rotate(180deg)";
};
options.forEach((item) => {
  const text = document.createElement("p");
  text.textContent = item.title;
  selected.append(text);
  text.onclick = () => {
    select.textContent = item.title;
    selected.classList.remove("openselected");
    icon.style.transform = "rotate(0deg)";
  };
});
