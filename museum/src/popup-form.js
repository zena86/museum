const ticketPrices = {
  permanent: 20,
  temporary: 25,
  combined: 40,
};

const ticketTypeNames = {
  permanent: 'Permanent exhibition',
  temporary: 'Temporary exhibition',
  combined: 'Combined Admission',
};

const elements = {
  outputType: document.getElementById('output-type'),
  basicAmount: document.getElementById('output-basicAmount'),
  seniorAmount: document.getElementById('output-seniorAmount'),
  basicPrice: document.getElementById('output-basicPrice'),
  seniorPrice: document.getElementById('output-seniorPrice'),
  labelBasicPrice: document.getElementById('label-basicPrice'),
  labelSeniorPrice: document.getElementById('label-seniorPrice'),
  basicSum: document.getElementById('output-basicSum'),
  seniorSum: document.getElementById('output-seniorSum'),
  total: document.getElementById('output-total'),
};

document.querySelector('.buy-btn').addEventListener('click', () => {
  const stored = localStorage.getItem('ticketData');
  if (!stored) return;

  const data = JSON.parse(stored);
  fillForm(data);
  fillOverview(data);
});

function fillForm({ type = '', basic = 0, senior = 0 }) {
  document.getElementById('input-type').value = type;
  document.getElementById('input-basic').value = basic;
  document.getElementById('input-senior').value = senior;
}

function fillOverview({ type, basic = 0, senior = 0 }) {
  const basicPrice = ticketPrices[type] || 0;
  const seniorPrice = basicPrice / 2;

  const basicSum = basic * basicPrice;
  const seniorSum = senior * seniorPrice;
  const total = basicSum + seniorSum;

  elements.outputType.textContent = ticketTypeNames[type] || '';
  elements.basicAmount.textContent = basic;
  elements.seniorAmount.textContent = senior;
  elements.basicPrice.textContent = basicPrice;
  elements.seniorPrice.textContent = seniorPrice;
  elements.labelBasicPrice.textContent = basicPrice;
  elements.labelSeniorPrice.textContent = seniorPrice;
  elements.basicSum.textContent = basicSum;
  elements.seniorSum.textContent = seniorSum;
  elements.total.textContent = total;
}

document.addEventListener('DOMContentLoaded', () => {
  const inputDate = document.getElementById('input-date');
  const today = new Date().toISOString().split('T')[0];
  inputDate.min = today;
});

const inputDateEl = document.getElementById('input-date');
const outputDateEl = document.getElementById('output-date');

inputDateEl.addEventListener('input', () => {
  const selectedDate = new Date(inputDateEl.value);
  const formatted = selectedDate.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric'
  });

  outputDateEl.textContent = formatted;
});

const inputTimeEl = document.getElementById('input-time');
const outputTimeEl = document.getElementById('output-time');

inputTimeEl.addEventListener('input', () => {
  const time = inputTimeEl.value;
  if (time) {
    const [hour, minute] = time.split(':');
    outputTimeEl.textContent = `${hour} : ${minute}`;
  } else {
    outputTimeEl.textContent = '';
  }
});

function updateDataAndOverview() {
  const type = document.getElementById('input-type').value;
  const basic = +document.getElementById('input-basic').value || 0;
  const senior = +document.getElementById('input-senior').value || 0;

  const data = { type, basic, senior };
  localStorage.setItem('ticketData', JSON.stringify(data));

  fillOverview(data);

  const savedData = localStorage.getItem('ticketData');
  if (savedData) {
    const newData = JSON.parse(savedData);
    const event = new CustomEvent('ticketDataChanged', { detail: newData });
    window.dispatchEvent(event);
  }
}

document.getElementById('input-basic').addEventListener('input', updateDataAndOverview);
document.getElementById('input-senior').addEventListener('input', updateDataAndOverview);
document.getElementById('input-type').addEventListener('change', updateDataAndOverview);

document.querySelectorAll('.amount-button').forEach(button => {
  button.addEventListener('click', () => {
    setTimeout(updateDataAndOverview, 0);
  });
});