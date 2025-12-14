const First = document.getElementById("First");
const Last = document.getElementById("Last");
const age = document.getElementById("age");
const Grade = document.getElementById("Grade");
const School = document.getElementById("School");
const Shirt = document.getElementById("Shirt");
const broFist = document.getElementById("broFist");
const broLast = document.getElementById("broLast");
const myForm = document.getElementById("Form");

myForm.onsubmit = (e) => {
  e.preventDefault();
  let myFirst = First.value;
  let myLast = Last.value;
  let myage = age.value;
  let myGrade = Grade.value;
  let mySchool = School.value;
  let myShirt = Shirt.value;
  let mybroFist = broFist.value;
  let mybroLast = broLast.value;

  const newUser = {
    myFirst,
    myLast,
    myage,
    myGrade,
    mySchool,
    myShirt,
    mybroFist,
    mybroLast,
  };
  console.log(newUser);
};
