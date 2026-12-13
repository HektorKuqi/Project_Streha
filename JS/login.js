// ============================================================
// login.js - kontrolli i formës "Hyr" (login.html)
// Kontrollon që fushat të jenë plotësuar saktë.
// Hyrja e vërtetë do të funksionojë kur të lidhet serveri.
// ============================================================

const loginForm = document.getElementById('loginForm');
const loginAlert = document.getElementById('loginAlert');

// shkruan mesazhin e gabimit poshtë fushës, p.sh. te <p id="loginEmailError">
function showError(id, message) {
    document.getElementById(id + 'Error').textContent = message;
}

loginForm.addEventListener('submit', function (event) {
    event.preventDefault();   // mos e rifresko faqen

    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    let ok = true;

    // fshij gabimet e vjetra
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

    if (!ok) {
        return;   // ka gabime, ndalo këtu
    }

    loginAlert.className = 'auth-alert success';
    loginAlert.textContent = 'Të dhënat janë në rregull. Hyrja do të funksionojë kur të lidhet serveri.';
    loginAlert.hidden = false;
    loginForm.reset();
});
