const result = document.querySelector('#result');
const expression = document.querySelector('#expression');
const keyboard = document.querySelector('.keyboard');

let current = '0';
let stored = null;
let operator = null;
let resetCurrent = false;

function render() {
  result.textContent = current;
  expression.textContent = operator && stored !== null
    ? `${formatDisplay(stored)} ${operator}`
    : '';
}

function formatDisplay(value) {
  return String(value).replace('.', ',');
}

function numberValue(value) {
  return Number(value.replace(',', '.'));
}

function formatResult(value) {
  if (!Number.isFinite(value)) return 'Erro';
  const rounded = Number.parseFloat(value.toPrecision(12));
  return String(rounded).replace('.', ',');
}

function enterDigit(digit) {
  if (current === 'Erro') current = '0';
  if (resetCurrent) {
    current = digit;
    resetCurrent = false;
  } else if (current === '0') {
    current = digit;
  } else if (current.replace(',', '').length < 14) {
    current += digit;
  }
  render();
}

function enterDecimal() {
  if (current === 'Erro') current = '0';
  if (resetCurrent) {
    current = '0,';
    resetCurrent = false;
  } else if (!current.includes(',')) {
    current += ',';
  }
  render();
}

function chooseOperator(nextOperator) {
  if (current === 'Erro') return;
  if (operator && !resetCurrent) calculate();
  stored = numberValue(current);
  operator = nextOperator;
  resetCurrent = true;
  render();
}

function calculate() {
  if (operator === null || stored === null || resetCurrent) return;
  const second = numberValue(current);
  let answer;

  switch (operator) {
    case '+': answer = stored + second; break;
    case '−': answer = stored - second; break;
    case '×': answer = stored * second; break;
    case '÷': answer = second === 0 ? NaN : stored / second; break;
  }

  current = formatResult(answer);
  stored = null;
  operator = null;
  resetCurrent = true;
  render();
}

function clearAll() {
  current = '0';
  stored = null;
  operator = null;
  resetCurrent = false;
  render();
}

function deleteDigit() {
  if (resetCurrent || current === 'Erro') {
    current = '0';
    resetCurrent = false;
  } else {
    current = current.length > 1 ? current.slice(0, -1) : '0';
    if (current === '-') current = '0';
  }
  render();
}

function percentage() {
  if (current !== 'Erro') {
    current = formatResult(numberValue(current) / 100);
    render();
  }
}

keyboard.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button) return;

  if (button.dataset.number !== undefined) enterDigit(button.dataset.number);
  if (button.dataset.operation) chooseOperator(button.dataset.operation);

  switch (button.dataset.action) {
    case 'clear': clearAll(); break;
    case 'delete': deleteDigit(); break;
    case 'decimal': enterDecimal(); break;
    case 'percent': percentage(); break;
    case 'equals': calculate(); break;
  }
});

document.addEventListener('keydown', (event) => {
  if (/^[0-9]$/.test(event.key)) enterDigit(event.key);
  else if (event.key === '.' || event.key === ',') enterDecimal();
  else if (event.key === '+') chooseOperator('+');
  else if (event.key === '-') chooseOperator('−');
  else if (event.key === '*') chooseOperator('×');
  else if (event.key === '/') { event.preventDefault(); chooseOperator('÷'); }
  else if (event.key === 'Enter' || event.key === '=') calculate();
  else if (event.key === 'Backspace') deleteDigit();
  else if (event.key === 'Escape') clearAll();
});

document.querySelector('#themeBtn').addEventListener('click', () => {
  document.body.classList.toggle('light');
});

render();
