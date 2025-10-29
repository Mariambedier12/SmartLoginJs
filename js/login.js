const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const loginBtn = document.getElementById('loginBtn');
const messageEl = document.getElementById('message');

function showMessage(text, color = '#f66') {
  messageEl.textContent = text;
  messageEl.style.color = color;
}

loginBtn.addEventListener('click', (e) => {
  e.preventDefault();

  const email = emailInput.value.trim().toLowerCase();
  const password = passwordInput.value;

  if (!email || !password) {
    showMessage('All inputs are required', '#ff6b6b');
    return;
  }

  const users = JSON.parse(localStorage.getItem('users') || '[]');
  const found = users.find(u => u.email === email && u.password === password);

  if (!found) {
    showMessage('Incorrect email or password', '#ff6b6b');
    return;
  }

  localStorage.setItem('currentUser', JSON.stringify(found));

  showMessage('Login successful — redirecting...', '#20e3d3');
  setTimeout(() => {
    window.location.href = 'index.html';
  }, 900);
});
