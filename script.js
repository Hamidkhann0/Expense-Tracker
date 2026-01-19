let inpname = document.getElementById("nameexpense");
let inpamount = document.getElementById("amount");
let submitbtn = document.getElementById("submitbtn");
let list = document.getElementById("list");
let typevalue = document.getElementById("type");

let expenses = [];

// ✅ Save to LocalStorage
function saveToLocal() {
  localStorage.setItem("expenses", JSON.stringify(expenses));
}

// ✅ Update balance, income, expense
function updateValues() {
  let balance = expenses.reduce((acc, item) => acc + item.amount, 0);

  let income = expenses
    .filter(item => item.amount > 0)
    .reduce((acc, item) => acc + item.amount, 0);

  let expense = expenses
    .filter(item => item.amount < 0)
    .reduce((acc, item) => acc + item.amount, 0);

  document.querySelector(".balance p").textContent = `Rs ${balance}`;
  document.querySelector(".income p").textContent = `Rs ${income}`;
  document.querySelector(".expense p").textContent = `Rs ${expense}`;

  saveToLocal(); // save whenever values change
}

// ✅ Render all items from array
function renderList() {
  list.innerHTML = ""; // clear old list

  expenses.forEach(exp => {
    let li = document.createElement("li");
    let span = document.createElement("span");
    let delBtn = document.createElement("button");

    li.textContent = exp.text + " ";
    span.textContent = exp.amount > 0 ? `+${exp.amount}` : `${exp.amount}`;
    delBtn.textContent = "×";
    delBtn.classList.add("delete-btn");

    li.classList.add(exp.amount > 0 ? "plus" : "minus");

    li.appendChild(span);
    li.appendChild(delBtn);
    list.appendChild(li);

    // delete handler
    delBtn.addEventListener("click", () => {
      expenses = expenses.filter(e => e.id !== exp.id);
      renderList();
      updateValues();
    });
  });
}

// ✅ Add new transaction
function additem() {
  let amountvalue = Number(inpamount.value);

  if (typevalue.value === "income") {
    amountvalue = Math.abs(amountvalue);
  } else {
    amountvalue = -Math.abs(amountvalue);
  }

  let newexpense = {
    id: Date.now(), // better unique id
    text: inpname.value,
    amount: amountvalue
  };

  expenses.push(newexpense);

  renderList();
  updateValues();

  // reset inputs
  inpname.value = "";
  inpamount.value = "";
  typevalue.value = "income";
}

// ✅ Load from LocalStorage
function init() {
  let stored = JSON.parse(localStorage.getItem("expenses"));
  if (stored) {
    expenses = stored;
  }
  renderList();
  updateValues();
}

submitbtn.addEventListener("click", additem);

// run init on page load
init();
