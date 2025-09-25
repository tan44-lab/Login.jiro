const registerBtn = document.getElementById('register');
const loginBtn = document.getElementById('login'); // <-- Corrected
const container = document.getElementById('container');

registerBtn.addEventListener('click', () => {
    container.classList.add('active');
});

loginBtn.addEventListener('click', () => {
    container.classList.remove('active');
});