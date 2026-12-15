let form = document.querySelector('#application-form');
let fullname = document.querySelector('#fullname');
let email = document.querySelector('#email');
let position = document.querySelector('#position');
let applicationCode = document.querySelector('#application-code');
let terms = document.querySelector('#terms');
let result = document.querySelector('#result');

function showError(input, errorId, message) {
  input.classList.remove('valid');
  input.classList.add('invalid');
  document.querySelector(errorId).textContent = message;
  return false;
}

function showSuccess(input, errorId) {
  input.classList.remove('invalid');
  input.classList.add('valid');
  document.querySelector(errorId).textContent = '';
  return true;
}

function validateFullname() {
  let value = fullname.value;

  if (value.length < 3 || value.includes(' ')) {
    return showError(fullname, '#fullname-error', 'Введіть ім’я мінімум з 3 символів без пробілів');
  }

  return showSuccess(fullname, '#fullname-error');
}

function validateEmail() {
  let value = email.value.trim();
  let atIndex = value.indexOf('@');
  let dotIndex = value.indexOf('.', atIndex);

  if (atIndex <= 0 || dotIndex <= atIndex + 1 || dotIndex === value.length - 1) {
    return showError(email, '#email-error', 'Введіть пошту з символом @ і крапкою після нього');
  }

  return showSuccess(email, '#email-error');
}

function validatePosition() {
  let value = position.value;

  if (value.length < 3 || value.includes(' ')) {
    return showError(position, '#position-error', 'Введіть посаду мінімум з 3 символів без пробілів');
  }

  return showSuccess(position, '#position-error');
}

function validateApplicationCode() {
  if (applicationCode.value.trim() !== 'CH16') {
    return showError(applicationCode, '#code-error', 'Код заяви має бути CH16');
  }

  return showSuccess(applicationCode, '#code-error');
}

function validateTerms() {
  if (!terms.checked) {
    return showError(terms, '#terms-error', 'Потрібно погодитися з умовами');
  }

  return showSuccess(terms, '#terms-error');
}

form.addEventListener('submit', function (event) {
  event.preventDefault();
  result.textContent = '';

  let nameOk = validateFullname();
  let emailOk = validateEmail();
  let positionOk = validatePosition();
  let codeOk = validateApplicationCode();
  let termsOk = validateTerms();

  if (nameOk && emailOk && positionOk && codeOk && termsOk) {
    result.textContent = `Заявку CH16 успішно оформлено, ${fullname.value.trim()}! Код заяви: ${applicationCode.value.trim()}.`;
  } else {
    form.querySelector('.invalid').focus();
  }
});

fullname.addEventListener('input', function () {
  result.textContent = '';
  validateFullname();
});

email.addEventListener('input', function () {
  result.textContent = '';
  validateEmail();
});

position.addEventListener('input', function () {
  result.textContent = '';
  validatePosition();
});

applicationCode.addEventListener('input', function () {
  result.textContent = '';
  validateApplicationCode();
});

terms.addEventListener('change', function () {
  result.textContent = '';
  validateTerms();
});

