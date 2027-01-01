// The budget data, shared by Home and Tracker
let budget = 0;
let periodDays = 7;
let expenses = [];

// Adds up all the expenses
function getTotal() {
   let total = 0;
   for (let i = 0; i < expenses.length; i++) {
    total = total + expenses[i].amount;
   }
   return total;



}

// Budget minus what has been spent
function getMoneyLeft() {
    return budget - getTotal();
}
