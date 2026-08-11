(function () {
  const expressionEl = document.getElementById('calc-expression');
  const display = document.getElementById('calc-display');
  const grid = document.getElementById('calc-grid');

  let current = '0';
  let previous = null;
  let operator = null;
  let resetNext = false;
  let expression = ''; // trail of everything pressed
  let justEvaluated = false;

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
    display.textContent = current;
    if (justEvaluated) {
      // show the full calculation on top, answer stays big below
      expressionEl.textContent = expression;
    } else if (previous !== null && operator) {
      // live trail while mid-calculation: e.g. "5×"
      expressionEl.textContent = `${previous} ${operator}`;
    } else {
      expressionEl.textContent = '';
    }
  }

  grid.addEventListener('click', (e) => {
    const btn = e.target.closest('.calc-btn');
    if (!btn) return;
    const type = btn.dataset.type;
    const label = btn.textContent;

    if (type === 'num' || type === 'num00') {
      const digits = type === 'num00' ? '00' : label;
      if (justEvaluated) {
        current = digits === '00' ? '0' : digits;
        previous = null;
        operator = null;
        expression = '';
        justEvaluated = false;
        resetNext = false;
      } else if (resetNext || current === '0') {
        current = digits === '00' ? '0' : digits;
        resetNext = false;
      } else {
        current += digits;
      }
    } else if (type === 'dot') {
      if (resetNext || justEvaluated) {
        current = '0.';
        resetNext = false;
        justEvaluated = false;
        previous = null;
        operator = null;
        expression = '';
      } else if (!current.includes('.')) {
        current += '.';
      }
    } else if (type === 'back') {
      current = current.length > 1 ? current.slice(0, -1) : '0';
    } else if (type === 'clear') {
      current = '0';
      previous = null;
      operator = null;
      resetNext = false;
      expression = '';
      justEvaluated = false;
    } else if (type === 'percent') {
      current = fmt(parseFloat(current) / 100);
    } else if (type === 'op') {
      if (previous !== null && operator && !resetNext) {
        current = fmt(compute(previous, current, operator));
      }
      previous = current;
      operator = label;
      resetNext = true;
      justEvaluated = false;
    } else if (type === 'eq') {
      if (previous !== null && operator) {
        // build the full calculation string for the top line, e.g. "5×3"
        expression = `${previous}${operator}${current}`;
        current = fmt(compute(previous, current, operator));
        previous = null;
        operator = null;
        resetNext = true;
        justEvaluated = true;
      }
    }
    render();
  });
})();