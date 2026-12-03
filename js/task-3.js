'use strict';
const nameInput = document.querySelector('#name-input');
const nameSpan = document.querySelector('#name-output');
nameInput.addEventListener('input', (event) => {
  const value = event.target.value.trim();
  console.log(value);
  if (value !== '') {
    nameSpan.textContent = value;
  } else {
    nameSpan.textContent = 'Anonymous';
  }
});
