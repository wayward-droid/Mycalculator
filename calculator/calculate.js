(function () {
  const display = document.getElementById('calc-display');
  const grid = document.getElementById('calc-grid');
  let current = '0';
  let previous = null;
  let operator = null;
  let resetNext = false;
  let expression = ''; // full history of what's been pressed

  function fmt(n) {
    if (!isFinite(n)) return 'Error';
    return (Math.round(n * 1e10) / 1e10).toString();
  }

  function compute(a, b, op) {
    a = parseFloat(a);
    b = parseFloat(b);
    if (op === '+') return a + b;
    if (op === '−') return a - b;
    if (op === '×') return a * b;
    if (op === '÷') return b === 0 ? NaN : a / b;
    return b;
  }

  function render() {
    // Show the running expression plus the current entry
    display.textContent = expression ? `${expression} ${current}` : current;
  }

  grid.addEventListener('click', (e) => {
    const btn = e.target.closest('.calc-btn');
    if (!btn) return;
    const type = btn.dataset.type;
    const label = btn.textContent;

    if (type === 'num') {
      if (resetNext || current === '0') {
        current = label;
        resetNext = false;
      } else {
        current += label;
      }
    } else if (type === 'dot') {
      if (resetNext) {
        current = '0.';
        resetNext = false;
      } else if (!current.includes('.')) {
        current += '.';
      }
    } else if (type === 'clear') {
      current = '0';
      previous = null;
      operator = null;
      resetNext = false;
      expression = '';
    } else if (type === 'sign') {
      current = fmt(parseFloat(current) * -1);
    } else if (type === 'percent') {
      current = fmt(parseFloat(current) / 100);
    } else if (type === 'op') {
      if (previous !== null && operator && !resetNext) {
        current = fmt(compute(previous, current, operator));
      }
      // append what's just been entered to the expression trail
      expression = expression ? `${expression} ${current} ${label}` : `${current} ${label}`;
      previous = current;
      operator = label;
      resetNext = true;
    } else if (type === 'eq') {
      if (previous !== null && operator) {
        expression = expression ? `${expression} ${current} =` : `${current} =`;
        current = fmt(compute(previous, current, operator));
        previous = null;
        operator = null;
        resetNext = true;
        // once equals is pressed, clear the trail so the next number starts fresh
        expression = '';
      }
    }
    render();
  });
})();