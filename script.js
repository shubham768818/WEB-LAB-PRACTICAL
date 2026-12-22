const result = document.getElementById('result');
document.querySelectorAll('[data-op]').forEach((button) => {
  button.addEventListener('click', () => {
    const first = document.getElementById('num1').value;
    const second = document.getElementById('num2').value;
    if (first.trim() === '' || second.trim() === '') {
      result.textContent = 'Enter both numbers';
      return;
    }
    const a = Number(first), b = Number(second);
    let answer;
    switch (button.dataset.op) {
      case 'add': answer = a + b; break;
      case 'subtract': answer = a - b; break;
      case 'multiply': answer = a * b; break;
      case 'divide':
        if (b === 0) { result.textContent = 'Cannot divide by zero'; return; }
        answer = a / b; break;
    }
    result.textContent = Number.isFinite(answer) ? String(Number(answer.toFixed(10))) : 'Invalid result';
  });
});
