const isAgreed = document.querySelector('#check');
const button = document.querySelector('#btn');
isAgreed.addEventListener('change', function () {
  button.disabled = !isAgreed.checked;
});