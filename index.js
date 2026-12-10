// 1. Prompt on load to set baseline
let startingBalance =
  parseFloat(prompt('Enter your starting balance:')) || 10000;
document.getElementById('balance-display').textContent =
  startingBalance.toFixed(2);

// 2. Recalculate totals when form is submitted
document.getElementById('transaction-form').addEventListener('submit', (e) => {
  e.preventDefault();

  const description = document.getElementById('description').value;
  const amount = parseFloat(document.getElementById('amount').value);
  const type = document.getElementById('type').value;

  if (description && !isNaN(amount) && type) {
    historyList.push({ description, amount, type });
    updateTotals();

    // Clear inputs
    document.getElementById('description').value = '';
    document.getElementById('amount').value = '';
    document.getElementById('type').value = '';
  }
});

let historyEl = document.getElementById('history-el');
const addElement = document.getElementById('js-add-list');

const historyList = [
  // { description: 'Food stuffs', amount: '400', type: 'expense' },
  // { description: 'House Rent', amount: '150', type: 'expense' },
  // { description: 'Salary', amount: '500', type: 'income' },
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
  updateTotals();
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
  updateTotals();
  inputElement.value = '';
  amountElement.value = '';
  typeElement.value = '';
}

// 3. Update all displays dynamically
function updateTotals() {
  let totalIncome = 0;
  let totalExpense = 0;

  historyList.forEach((item) => {
    const itemAmount = parseFloat(item.amount) || 0;
    if (item.type === 'income') {
      totalIncome += itemAmount;
    } else {
      totalExpense += itemAmount;
    }
  });

  const currentBalance = startingBalance + totalIncome - totalExpense;

  document.getElementById('balance-display').textContent =
    currentBalance.toFixed(2);
  document.getElementById('income-display').textContent =
    totalIncome.toFixed(2);
  document.getElementById('expense-display').textContent =
    totalExpense.toFixed(2);

  // Calculate proportional widths
  const totalCashFlow = totalIncome + totalExpense;

  let incomePercentage = 0;
  let expensePercentage = 0;

  if (totalCashFlow > 0) {
    incomePercentage = (totalIncome / totalCashFlow) * 100;
    expensePercentage = (totalExpense / totalCashFlow) * 100;
  }

  // Update both bar widths
  document.getElementById('income-fill').style.width = incomePercentage + '%';
  document.getElementById('expense-fill').style.width = expensePercentage + '%';
}
