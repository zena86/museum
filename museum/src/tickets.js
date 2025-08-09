function serializeForm(formNode) {
  const { elements } = formNode

  const data = Array.from(elements)
    .filter((item) => !!item.name)
    .map((element) => {
      const { name, value, type } = element
      const isChecked = type === 'radio' ? element.checked : element.value

      return { name, value, isChecked }
    })
}

function handleFormSubmit(e) {
  e.preventDefault();

  updateResult();

  const data = serializeForm(applicantForm);
}

const applicantForm = document.getElementById('tickets-form');
applicantForm.addEventListener('submit', handleFormSubmit);

const ticketPrices = {
  permanent: 20,
  temporary: 25,
  combined: 40,
};

const radios = document.querySelectorAll('input[name="ticket-type"]');
const basicInput = document.querySelector('#basic-input');
const seniorInput = document.querySelector('#senior-input');
const totalDisplay = document.querySelector('#total-display');
const amountBtns = document.querySelectorAll('.amount-btn');

const total = applicantForm.elements["total"];
const basicValue = applicantForm.elements["basic"];
const seniorValue = applicantForm.elements["senior"];

function getSelectedTicketType() {
  const selectedRadio = Array.from(radios).find(radio => radio.checked);
  return selectedRadio ? selectedRadio.value : null;
}

function getTicketPrice(type) {
  return ticketPrices[type] || 0;
}

function updateResult() {
  const checkedType = getSelectedTicketType();
  const price = getTicketPrice(checkedType);
  const basic = basicValue.valueAsNumber;
  const senior = seniorValue.valueAsNumber;
  total.value = basic*price + senior*(price/2);

  localStorage.setItem('ticketData', JSON.stringify({
    type: checkedType,
    basic,
    senior,
  }));
}

amountBtns.forEach(button => {
  button.addEventListener('click', () => {
    setTimeout(updateResult, 0);
  });
});

function restoreFromLocalStorage() {
  const saved = localStorage.getItem('ticketData');
  if (!saved) return;

  const data = JSON.parse(saved);

  const selectedRadio = Array.from(radios).find(r => r.value === data.type);
  if (selectedRadio) {
    selectedRadio.checked = true;
  }

  basicValue.value = data.basic;
  seniorValue.value = data.senior;
}

function restoreFromLocalStorageData(data) {
  if (!data) return;

  const selectedRadio = Array.from(radios).find(r => r.value === data.type);
  if (selectedRadio) {
    selectedRadio.checked = true;
  }

  basicValue.value = data.basic ?? 0;
  seniorValue.value = data.senior ?? 0;
}

restoreFromLocalStorage();
applicantForm.addEventListener("input", updateResult);
updateResult();

window.addEventListener('ticketDataChanged', (event) => {
  const data = event.detail;
  restoreFromLocalStorageData(data);
  updateResult();
});

