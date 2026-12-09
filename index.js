let historyEl = document.getElementById('history-el');
const addElement = document.getElementById('js-add-list');

const historyList = [
  { description: 'Food stuffs', amount: '$400', type: 'expense' },
  { description: 'House Rent', amount: '$150', type: 'expense' },
  { description: 'Salary', amount: '$500', type: 'income' },
];

renderHistory();
function renderHistory() {
  let historyAcc = '';
  for (let i = 0; i < historyList.length; i++) {
    const listObject = historyList[i];
    const { description, amount, type } = listObject;

    const colorStyle =
      type && type.toLowerCase() === 'income' ? 'color: green;' : 'color: red;';

    const html = `
      <div class="js-div" style="${colorStyle}">
        <div>${description}</div>
        <div>$${amount}</div>
        <div>${type}</div>
        <button onclick="historyList.splice(${i}, 1); renderHistory();" class="js-delete-btn">delete</button>
      </div>
    `;
    historyAcc += html;
  }
  historyEl.innerHTML = historyAcc;
}
addElement.addEventListener('click', (e) => {
  e.preventDefault(); //i am using this to stop the browser from reloading the page since my button is inside the form html element
  addList();
});

function addList() {
  const inputElement = document.getElementById('description');
  const amountElement = document.getElementById('amount');
  const typeElement = document.getElementById('type');
  const description = inputElement.value;
  const amount = amountElement.value;
  const type = typeElement.value;
  historyList.push({
    description,
    amount,
    type,
  });

  renderHistory();
  inputElement.value = '';
  amountElement.value = '';
  typeElement.value = '';
}

/*const todoList = ["make dinner", "wash dishes"];

renderTodoList();

function renderTodoList() {
  let todoListHTML = "";
  for (let i = 0; i < todoList.length; i++) {
    const todo = todoList[i];
    const html = `<p>${todo}</p>`;
    todoListHTML += html;
  }
  console.log(todoListHTML);

  document.querySelector(".js-todo-list").innerHTML = todoListHTML;
}

//   const todoList = [];
function addTodo() {
  const inputElement = document.querySelector(".js-name-input");
  const name = inputElement.value;
  todoList.push(name);
  console.log(todoList);
  // document.querySelector(".js-output").innerHTML = todoList;
  inputElement.value = "";

  renderTodoList();
}










const todoList = [
  { name: "make dinner", dueDate: "2025-12-22" },
  { name: "wash dishes", dueDate: "2025-12-25" },
];

renderTodoList();

function renderTodoList() {
  let todoListHTML = "";
  for (let i = 0; i < todoList.length; i++) {
    const todoObject = todoList[i];
    // const name = todoObject.name;
    // const dueDate =todoObject.dueDate;
    // shortcut call destructing below
    const { name, dueDate } = todoObject;
    const html = `<p>
    ${name} ${dueDate}
    <button onclick = "
    todobuttonList.splice(${i},1);
    renderTodoList();
    ">delete</button>
    </p>`;
    todoListHTML += html;
  }

  document.querySelector(".js-todo-list").innerHTML = todoListHTML;
}

//   const todoList = [];
function addTodo() {
  const inputElement = document.querySelector(".js-name-input");
  const name = inputElement.value;
  const dateInputElement = document.querySelector(".js-due-date-input");
  const dueDate = dateInputElement.value;
  todoList.push({
    // name: name,
    // dueDate: dueDate, shortcut below
    name,
    dueDate,
  });






  const todoList = [
  {
    name: 'make dinner',
    dueDate: '2022-12-22',
  },
  { name: 'wash dishes', dueDate: '2022-12-22' },
];

renderTodoList();

function renderTodoList() {
  let todoListHTML = '';

  todoList.forEach(function (todoObject, index) {
    const { name, dueDate } = todoObject;
    // GENERATING THE HTML USING JAVASCRIPT
    const html = `
        <div>${name}</div>
        <div>${dueDate}</div>
        <button onclick = "
        todoList.splice(${index},1) 
        renderTodoList();"
        class ="delete-todo-button">Delete
        </button>
          `;
    todoListHTML += html;
  });

  document.querySelector('.js-todo-list').innerHTML = todoListHTML;

  console.log(todoListHTML);
}

function addTodo() {
  const inputElement = document.querySelector('.js-input-name');
  const dateInputElement = document.querySelector('.js-due-date-input');
  const name = inputElement.value;
  const dueDate = dateInputElement.value;
  todoList.push({
    // name:name,
    // dueDate:dueDate
    name,
    dueDate,
  });
  // console.log(todoList);
  */
