const loginForm = document.getElementById('loginForm');
const loginAlert = document.getElementById('loginAlert');

function showError(id, message) {
    document.getElementById(id + 'Error').textContent = message;
}

loginForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    let ok = true;

    showError('loginEmail', '');
    showError('loginPassword', '');
    loginAlert.hidden = true;

    if (email === '') {
        showError('loginEmail', 'Shkruaj email-in.');
        ok = false;
    } else if (!email.includes('@') || !email.includes('.')) {
        showError('loginEmail', 'Ky email nuk duket i saktë.');
        ok = false;
    }

    if (password === '') {
        showError('loginPassword', 'Shkruaj fjalëkalimin.');
        ok = false;
    }

    if (!ok) return;

    loginAlert.className = 'auth-alert success';
    loginAlert.textContent = 'Të dhënat janë në rregull. Hyrja do të funksionojë kur të lidhet serveri.';
    loginAlert.hidden = false;
    loginForm.reset();
});
