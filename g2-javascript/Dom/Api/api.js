// http://65.108.159.44:5000/user/3

const container = document.getElementById("container");

fetch("http://65.108.159.44:5000/getTask")
  .then((res) => res.json())
  .then((data) => {
    data.forEach((element) => {
      const card = document.createElement("div");
      const title = document.createElement("h2");
      const del = document.createElement("del");

      element.created
        ? (del.textContent = element.task)
        : (title.textContent = element.task);

      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "delete";

      console.log(element);

      deleteBtn.onclick = () => {
        deleteFunction(element.id);
      };

      const updateBtn = document.createElement("button");
      updateBtn.textContent = "bajarildi";

      updateBtn.onclick = () => {
        updateFunvtio(true, element.id);
      };

      card.append(title);
      card.append(del);
      card.append(deleteBtn);
      card.append(updateBtn);
      container.append(card);
    });
  });

// ---------------  malumot yangilash update -------------
function updateFunvtio(data, id) {
  fetch(`http://65.108.159.44:5000/updateTask/${id}`, {
    method: "PATCH",
    body: JSON.stringify({ created: data }),
    headers: {
      "Content-type": "application/json",
    },
  })
    .then((res) => res.json())
    .then((data) => {
      console.log(data);
      window.location.reload(); // bu brouserni yangilash funksiyasi
    });
}

// ---------------  malumot qoshish POST -------------
// http://65.108.159.44:5000/addTasks

const taskinput = document.getElementById("taskinput");
const addData = document.getElementById("addData");
addData.onclick = () => {
  let mytask = taskinput.value;

  fetch("http://65.108.159.44:5000/addTasks", {
    method: "POST",
    body: JSON.stringify({ task: mytask }),
    headers: {
      "Content-type": "application/json",
    },
  })
    .then((res) => res.json())
    .then((data) => {
      console.log(data);
      window.location.reload(); // bu brouserni yangilash funksiyasi
    });
};

// -------------- delete function ----------
function deleteFunction(id) {
  fetch(`http://65.108.159.44:5000/deleteTasks/${id}`, {
    method: "DELETE",
  })
    .then((res) => res.json())
    .then((data) => {
      console.log(data);
      window.location.reload();
    });
}

// post
// get
// delete
// update
// patch

// fetch

// 1 000 000 000 000 000 000 000 000
