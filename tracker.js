// Runs when the user clicks Save budget
function saveBudget() {
    let amount = parseFloat(document.getElementById("budgetAmount").value);
    let message = document.getElementById("budgetMessage");

    if (isNaN(amount) || amount <= 0) {
        message.textContent = "Please enter an amount above 0.";
        return;


    }

    budget = amount;
    periodDays = parseInt(document.getElementById("periodLength").value);
    message.textContent = "Budget saved: GH¢" + budget + " for " + periodDays + " days.";

    showTotals();

}

// Runs when the user clicks Add expense
function addExpense() {
    let description = document.getElementById("description").value.trim();
    let amount = parseFloat(document.getElementById("amount").value);
    let category = document.getElementById("category").value;
    let date = document.getElementById("expenseDate").value;
    let message = document.getElementById("expenseMessage");

    if (description == "" || date == "") {
        message.textContent = "Please fill in the description and date.";
        return;




    }
    if (isNaN(amount) || amount <= 0) {
        message.textContent = "Please enter an amount above 0.";
        return;
    }

    expenses.push({ date: date, description: description, category: category, amount: amount });
    message.textContent = "Expense added.";
    document.getElementById("description").value = "";
    document.getElementById("amount").value = "";
    showExpenses();
}

// Draws the table from the list
function showExpenses() {
    let list = document.getElementById("expenseList");
    list.textContent = "";

    for (let i = 0; i < expenses.length; i++) {
        let row = list.insertRow();
        row.insertCell().textContent = expenses[i].date;
        row.insertCell().textContent = expenses[i].description;
        row.insertCell().textContent = expenses[i].category;
        row.insertCell().textContent = "GH¢" + expenses[i].amount.toFixed(2);

        let button = document.createElement("button");
        button.textContent = "Delete";
        button.onclick = function () { deleteExpense(i); };
        row.insertCell().appendChild(button);
    }

    showTotals();
}

// Removes one expense, after asking first
function deleteExpense(position) {
    if (confirm("Delete this expense?")) {
        expenses.splice(position, 1);
        showExpenses();
    }
}

// Shows what is spent and what is left
function showTotals() {
    let line = document.getElementById("summaryLine");
    let left = getMoneyLeft();

    if (budget == 0) {
        line.textContent = "Spent GH¢" + getTotal().toFixed(2) + ". Set a budget to see what is left.";
    } else if (left < 0) {
        line.textContent = "Spent GH¢" + getTotal().toFixed(2) + ". You have gone over your budget by GH¢" + (-left).toFixed(2) + ".";
    } else {
        line.textContent = "Spent GH¢" + getTotal().toFixed(2) + ", left GH¢" + left.toFixed(2);
    }
}

// Adds extra pocket money to the budget
function addMoney() {
  let extra = parseFloat(document.getElementById("extraMoney").value);
  let message = document.getElementById("budgetMessage");

  if (budget == 0) {
    message.textContent = "Please save a budget first.";
    return;
  }

  if (isNaN(extra) || extra <= 0) {
    message.textContent = "Please enter an amount above 0.";
    return;
  }

  budget = budget + extra;
  document.getElementById("extraMoney").value = "";
  message.textContent = "Money added. Your budget is now GH¢" + budget + ".";
  showTotals();
}

// Clears everything for a new period, after asking first
function startNewPeriod() {
  if (confirm("Start a new period? This clears your budget and expenses.")) {
    budget = 0;
    expenses = [];
    document.getElementById("budgetAmount").value = "";
    document.getElementById("budgetMessage").textContent = "New period started. Please set your budget.";
    showExpenses();
  }
}
// Runs once when the page opens
showExpenses();








