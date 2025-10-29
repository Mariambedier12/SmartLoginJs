const welcomeEl = document.getElementById('welcome');
const logoutBtn = document.getElementById('logoutBtn');

const currentUser = JSON.parse(localStorage.getItem('currentUser'));

if (!currentUser) {
  window.location.href = 'login.html';
} else {
  welcomeEl.textContent = `Welcome, ${currentUser.name}!`;
}

logoutBtn.addEventListener('click', () => {
  localStorage.removeItem('currentUser');
  window.location.href = 'login.html';
});
