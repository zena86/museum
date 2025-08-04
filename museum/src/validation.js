const inputName = document.getElementById('input-name');
const nameError = document.getElementById('name-error');

const inputEmail = document.getElementById('input-email');
const emailError = document.getElementById('email-error');

const inputPhone = document.getElementById('input-phone');
const phoneError = document.getElementById('phone-error');

function validateName() {
  const value = inputName.value.trim();
  const regex = /^[a-zA-Zа-яА-ЯёЁ\s]{3,15}$/;

  if (!regex.test(value)) {
    nameError.textContent = "Name must be 3-15 characters, Russian or English letters and spaces only";
    nameError.classList.add('active');
    inputName.classList.add('error');
  } else {
    nameError.textContent = "";
    nameError.classList.remove('active');
    inputName.classList.remove('error');
  }
}

function validateEmail(email) {
  const regex = /^[a-zA-Z0-9_-]{3,15}@[a-zA-Z]{4,}\.[a-zA-Z]{2,}$/;
  return regex.test(email);
}

function checkEmail() {
  const email = inputEmail.value.trim();
  if (!validateEmail(email)) {
    inputEmail.classList.add('error');
    emailError.textContent = 'Please enter a valid email (e.g. user123@mail.com)';
    emailError.classList.add('active');
  } else {
    inputEmail.classList.remove('error');
    emailError.textContent = '';
    emailError.classList.remove('active');
  }
}

function validatePhone() {
  const value = inputPhone.value.trim();

  const regex = /^(\d{2,3}[- ]?){1,4}\d{2,3}$/;

  const digitsOnly = value.replace(/[- ]/g, '');

  if (!regex.test(value) || digitsOnly.length > 10) {
    inputPhone.classList.add('error');
    phoneError.textContent = 'Phone number must contain up to 10 digits, optionally separated by spaces or hyphens in groups of 2 or 3.';
    phoneError.classList.add('active');
    return false;
  } else {
    inputPhone.classList.remove('error');
    phoneError.textContent = '';
    phoneError.classList.remove('active');
    return true;
  }
}

inputName.addEventListener('input', validateName);
inputName.addEventListener('blur', validateName);

inputEmail.addEventListener('blur', checkEmail);

inputPhone.addEventListener('input', validatePhone);
inputPhone.addEventListener('blur', validatePhone);