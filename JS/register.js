// ============================================================
// register.js - kontrolli i formës "Regjistrohu" (register.html)
// Kontrollon që fushat të jenë plotësuar saktë.
// Llogaria do të ruhet kur të lidhet serveri.
// ============================================================

const registerForm = document.getElementById('registerForm');
const registerAlert = document.getElementById('registerAlert');
const roleSelect = document.getElementById('regRole');

// Butoni "Listo pronën tënde" hap register.html?roli=mikprites,
// kështu që zgjedhim automatikisht "Mikpritës".
const params = new URLSearchParams(window.location.search);
if (params.get('roli') === 'mikprites') {
    roleSelect.value = 'host';
}

// shkruan mesazhin e gabimit poshtë fushës, p.sh. te <p id="regEmailError">
function showError(id, message) {
    document.getElementById(id + 'Error').textContent = message;
}

registerForm.addEventListener('submit', function (event) {
    event.preventDefault();   // mos e rifresko faqen

    const first = document.getElementById('regFirst').value.trim();
    const last = document.getElementById('regLast').value.trim();
    const email = document.getElementById('regEmail').value.trim();
    const phone = document.getElementById('regPhone').value.trim();
    const password = document.getElementById('regPassword').value;
    const confirm = document.getElementById('regConfirm').value;
    let ok = true;

    // fshij gabimet e vjetra
    showError('regFirst', '');
    showError('regLast', '');
    showError('regEmail', '');
    showError('regPhone', '');
    showError('regPassword', '');
    showError('regConfirm', '');
    registerAlert.hidden = true;

    if (first === '') {
        showError('regFirst', 'Shkruaj emrin.');
        ok = false;
    }

    if (last === '') {
        showError('regLast', 'Shkruaj mbiemrin.');
        ok = false;
    }

    if (email === '') {
        showError('regEmail', 'Shkruaj email-in.');
        ok = false;
    } else if (!email.includes('@') || !email.includes('.')) {
        showError('regEmail', 'Ky email nuk duket i saktë.');
        ok = false;
    }

    if (phone === '') {
        showError('regPhone', 'Shkruaj numrin e telefonit.');
        ok = false;
    }

    if (password.length < 8) {
        showError('regPassword', 'Fjalëkalimi duhet të ketë të paktën 8 karaktere.');
        ok = false;
    }

    if (confirm !== password) {
        showError('regConfirm', 'Fjalëkalimet nuk përputhen.');
        ok = false;
    }

    if (!ok) {
        return;   // ka gabime, ndalo këtu
    }

    registerAlert.className = 'auth-alert success';
    registerAlert.textContent = 'Faleminderit, ' + first + '! Llogaria do të ruhet kur të lidhet serveri.';
    registerAlert.hidden = false;
    registerForm.reset();
});
