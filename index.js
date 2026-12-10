const startingBalance =
  parseFloat(prompt('Enter your starting balance:')) || 10000;
document.getElementById('balance-display').textContent =
  startingBalance.toFixed(2);

const historyEl = document.getElementById('history-el');
const formEl = document.getElementById('transaction-form');
const historyList = [];

renderHistory();
updateTotals();

formEl.addEventListener('submit', (e) => {
  e.preventDefault();

  const descriptionInput = document.getElementById('description');
  const amountInput = document.getElementById('amount');
  const typeInput = document.getElementById('type');

  const description = descriptionInput.value.trim();
  const amount = parseFloat(amountInput.value);
  const type = typeInput.value;

  if (description && !Number.isNaN(amount) && type) {
    historyList.push({ description, amount, type });
    renderHistory();
    updateTotals();

    descriptionInput.value = '';
    amountInput.value = '';
    typeInput.value = '';
  }
});

function deleteItem(index) {
  historyList.splice(index, 1);
  renderHistory();
  updateTotals();
}

function renderHistory() {
  let historyAcc = '';

  for (let i = 0; i < historyList.length; i++) {
    const { description, amount, type } = historyList[i];
    const isIncome = type && type.toLowerCase() === 'income';
    const colorStyle = isIncome ? 'color: green;' : 'color: red;';

    historyAcc += `
      <div class="js-div" style="${colorStyle}">
        <div>${description}</div>
        <div>$${Number(amount).toFixed(2)}</div>
        <div>${type}</div>
        <button type="button" onclick="deleteItem(${i})" class="js-delete-btn">delete</button>
      </div>
    `;
  }

  historyEl.innerHTML = historyAcc;
}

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

  const totalCashFlow = totalIncome + totalExpense;
  let incomePercentage = 0;
  let expensePercentage = 0;

  if (totalCashFlow > 0) {
    incomePercentage = (totalIncome / totalCashFlow) * 100;
    expensePercentage = (totalExpense / totalCashFlow) * 100;
  }

  document.getElementById('income-fill').style.width = `${incomePercentage}%`;
  document.getElementById('expense-fill').style.width = `${expensePercentage}%`;
}
