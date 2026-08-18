const cl = console.log;

const form = document.getElementById("form");
const formInput = document.getElementById("formInput");
const list = document.getElementById("list");
const submitButton = document.getElementById("submitButton");
const updateButton = document.getElementById("updateButton");

// Database

let todoArr = [
  { id: "122", todoItem: "HTML" },
  { id: "123", todoItem: "CSS" },
  { id: "124", todoItem: "JavaScript" },
];

function ui(arr) {
  let result = "";

  arr.forEach((ele) => {
    result += `<li class="list-group-item d-flex justify-content-between align-items-center" id=${ele.id}>
                        <strong>${ele.todoItem}</strong>
                        <div>
                          <i  onclick = "editTodo(this)" class="fa-solid fa-pen-to-square fa-2x text-primary"></i>
                           
                            <i onclick="removeLi(this)" class="fa-solid fa-trash fa-2x text-danger"></i>

                        </div>
                    </li>`;
  });
  list.innerHTML = result;
}

ui(todoArr);

// Creating functions

function createLi(obj) {
  let li = document.createElement("li");
  li.id = obj.id;

  li.className = `list-group-item d-flex justify-content-between align-items-center`;

  li.innerHTML = `    <strong>${obj.todoItem}</strong>
                        <div>
                            <i  onclick = "editTodo(this)" class="fa-solid fa-pen-to-square fa-2x text-primary"></i>
                           
                            <i onclick="removeLi(this)" class="fa-solid fa-trash fa-2x text-danger"></i>
                        </div>`;
  list.append(li);
}
//remove
function removeLi(ele) {
  let removeId = ele.closest("li").id;
  let getConfirmed = confirm("Are you sure you want to delete this todo?");

  if (getConfirmed) {
    let getIndex = todoArr.findIndex((ele) => ele.id === removeId);
    todoArr.splice(getIndex, 1);
    ele.closest("li").remove();
    updateButton.classList.add("d-none");
    submitButton.classList.remove("d-none");
    form.reset();
  }
}
//edit
function editTodo(ele) {
  let editId = ele.closest("li").id;

  let editObj = todoArr.find((ele) => ele.id === editId);

  formInput.value = editObj.todoItem;

  submitButton.classList.add("d-none");
  updateButton.classList.remove("d-none");
  updateButton.setAttribute("data-updateId", editId);
}
//update
function onUpdateClick(event) {
  let updateId = event.target.getAttribute("data-updateId");

  let getIndex = todoArr.findIndex((ele) => ele.id === updateId);

  todoArr[getIndex] = { id: updateId, todoItem: formInput.value };

  document.getElementById(updateId).querySelector("strong").innerText =
    formInput.value;

  submitButton.classList.remove("d-none");
  updateButton.classList.add("d-none");

  form.reset();
}

function onTodoAdd(event) {
  event.preventDefault();

  let todo = formInput.value;

  let obj = {
    id: crypto.randomUUID(),
    todoItem: todo,
  };

  todoArr.push(obj);
  createLi(obj);

  form.reset();
}

form.addEventListener("submit", onTodoAdd);
updateButton.addEventListener("click", onUpdateClick);