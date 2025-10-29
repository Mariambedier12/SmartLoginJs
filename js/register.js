const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const signupBtn = document.getElementById('signupBtn');
const messageEl = document.getElementById('message');

function showMessage(text, color = '#f66') {
  messageEl.textContent = text;
  messageEl.style.color = color;
}

signupBtn.addEventListener('click', (e) => {
  e.preventDefault();

  const name = nameInput.value.trim();
  const email = emailInput.value.trim().toLowerCase();
  const password = passwordInput.value;

  if (!name || !email || !password) {
    showMessage('All inputs are required', '#ff6b6b');
    return;
  }

  const users = JSON.parse(localStorage.getItem('users') || '[]');

  if (users.some(u => u.email === email)) {
    showMessage('Email already registered — try another', '#ff6b6b');
    return;
  }

  users.push({ name, email, password });
  localStorage.setItem('users', JSON.stringify(users));

  showMessage('Registered successfully — redirecting...', '#20e3d3');

  setTimeout(() => {
    window.location.href = 'login.html';
  }, 900);
});
