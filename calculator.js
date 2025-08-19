const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');

buttons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const value = btn.dataset.value;
    if (value !== undefined) {
      display.value += value;
    }
  });
});

document.getElementById('clear').addEventListener('click', () => {
  display.value = '';
});

document.getElementById('equals').addEventListener('click', () => {
  try {
    display.value = eval(display.value);
  } catch (error) {
    display.value = 'Error';
  }
});
