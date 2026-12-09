/* =========================================================
   Streha – login.js
   1) StrehaAuth: ndihmës të përbashkët (validim, mesazhe,
      Shfaq/Fshih fjalëkalimin, API demo). register.js i
      përdor të njëjtët, ndaj register.html e ngarkon këtë
      skedar para register.js.
   2) Logjika e faqes login.html (vetëm nëse #loginForm ekziston).

   KUJDES: nuk ka ende server. authApi më poshtë vetëm
   simulon përgjigjen. Kur të keni backend, zëvendësoni
   trupin e funksioneve me fetch() te endpoint-et tuaja.
   ========================================================= */

const StrehaAuth = (() => {

    const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    /* ---------- API (demo) ---------- */
    const authApi = {
        // TODO backend: return fetch('/api/auth/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }).then(r => r.json());
        login(data) {
            return fakeRequest({ ok: true, user: { email: data.email } });
        },
        // TODO backend: POST /api/auth/register  (data.role = 'guest' | 'host')
        register(data) {
            return fakeRequest({ ok: true, user: { email: data.email, role: data.role } });
        }
    };

    function fakeRequest(result) {
        return new Promise(resolve => setTimeout(() => resolve(result), 700));
    }

    /* ---------- localStorage i sigurt ---------- */
    const storage = {
        get(key) {
            try { return localStorage.getItem(key); } catch (e) { return null; }
        },
        set(key, value) {
            try { localStorage.setItem(key, value); } catch (e) { /* injoro */ }
        },
        remove(key) {
            try { localStorage.removeItem(key); } catch (e) { /* injoro */ }
        }
    };

    /* ---------- validuesit: kthejnë '' nëse është në rregull ---------- */
    const validators = {
        required(value, label) {
            return value.trim() ? '' : `${label} është i detyrueshëm.`;
        },
        name(value, label) {
            const v = value.trim();
            if (!v) return `${label} është i detyrueshëm.`;
            if (v.length < 2) return `${label} duhet të ketë të paktën 2 shkronja.`;
            if (!/^[\p{L}\s'-]+$/u.test(v)) return `${label} mund të ketë vetëm shkronja.`;
            return '';
        },
        email(value) {
            const v = value.trim();
            if (!v) return 'Shkruaj adresën e email-it.';
            if (!EMAIL_RE.test(v)) return 'Ky email nuk duket i saktë (p.sh. emri@shembull.com).';
            return '';
        },
        phone(value) {
            const digits = value.replace(/[\s-]/g, '');
            if (!digits) return 'Shkruaj numrin e telefonit.';
            if (!/^\d{6,12}$/.test(digits)) return 'Numri duhet të ketë 6–12 shifra, pa prefiksin e shtetit.';
            return '';
        },
        password(value) {
            if (!value) return 'Shkruaj një fjalëkalim.';
            if (value.length < 8) return 'Fjalëkalimi duhet të ketë të paktën 8 karaktere.';
            if (!/[A-Za-z]/.test(value) || !/\d/.test(value)) return 'Përdor të paktën një shkronjë dhe një numër.';
            return '';
        }
    };

    /* ---------- shfaqja e gabimeve në fusha ---------- */
    function setFieldError(input, message) {
        const field = input.closest('.auth-field');
        const errorEl = document.getElementById(input.id + 'Error');
        if (field) {
            field.classList.toggle('is-invalid', Boolean(message));
            field.classList.toggle('is-valid', !message && input.value.trim() !== '');
        }
        if (errorEl) errorEl.textContent = message || '';
        input.setAttribute('aria-invalid', message ? 'true' : 'false');
        if (errorEl) input.setAttribute('aria-describedby', errorEl.id);
    }

    function clearFieldError(input) {
        const field = input.closest('.auth-field');
        if (field) field.classList.remove('is-invalid', 'is-valid');
        const errorEl = document.getElementById(input.id + 'Error');
        if (errorEl) errorEl.textContent = '';
        input.removeAttribute('aria-invalid');
    }

    /* ---------- mesazhi i madh sipër formës ---------- */
    function showAlert(el, type, message) {
        if (!el) return;
        el.dataset.type = type;
        el.textContent = message;
        el.hidden = false;
        // rinis animacionin
        el.style.animation = 'none';
        void el.offsetWidth;
        el.style.animation = '';
    }

    function hideAlert(el) {
        if (el) el.hidden = true;
    }

    function shake(el) {
        if (!el) return;
        el.classList.remove('auth-shake');
        void el.offsetWidth;
        el.classList.add('auth-shake');
    }

    /* ---------- Shfaq / Fshih fjalëkalimin ---------- */
    function initPasswordToggles(root = document) {
        root.querySelectorAll('.auth-toggle[data-toggle-for]').forEach(btn => {
            const input = document.getElementById(btn.dataset.toggleFor);
            if (!input) return;
            btn.addEventListener('click', () => {
                const show = input.type === 'password';
                input.type = show ? 'text' : 'password';
                btn.textContent = show ? 'Fshih' : 'Shfaq';
                btn.setAttribute('aria-pressed', String(show));
                btn.setAttribute('aria-label', show ? 'Fshih fjalëkalimin' : 'Shfaq fjalëkalimin');
                input.focus();
            });
        });
    }

    /* ---------- butoni gjatë "dërgimit" ---------- */
    function setLoading(button, loading, idleText) {
        button.disabled = loading;
        button.classList.toggle('is-loading', loading);
        button.textContent = loading ? 'Duke kontrolluar' : idleText;
    }

    return {
        authApi, storage, validators,
        setFieldError, clearFieldError,
        showAlert, hideAlert, shake,
        initPasswordToggles, setLoading
    };
})();


/* =========================================================
   Faqja e hyrjes
   ========================================================= */
(() => {
    const form = document.getElementById('loginForm');
    if (!form) return;

    const { authApi, storage, validators, setFieldError, clearFieldError,
            showAlert, hideAlert, shake, initPasswordToggles, setLoading } = StrehaAuth;

    const REMEMBER_KEY = 'streha.rememberedEmail';

    const email = document.getElementById('loginEmail');
    const password = document.getElementById('loginPassword');
    const remember = document.getElementById('rememberMe');
    const submit = document.getElementById('loginSubmit');
    const alertBox = document.getElementById('loginAlert');
    const card = form.closest('.auth-card');

    initPasswordToggles(form);

    /* Më mbaj mend: plotëso email-in nga vizita e kaluar */
    const savedEmail = storage.get(REMEMBER_KEY);
    if (savedEmail) {
        email.value = savedEmail;
        remember.checked = true;
    }

    remember.addEventListener('change', () => {
        if (!remember.checked) {
            storage.remove(REMEMBER_KEY);
        }
    });

    /* validimi gjatë shkrimit – vetëm pasi fusha është prekur */
    const checks = {
        loginEmail: () => validators.email(email.value),
        loginPassword: () => (password.value ? '' : 'Shkruaj fjalëkalimin.')
    };

    [email, password].forEach(input => {
        input.addEventListener('blur', () => {
            if (input.value !== '') setFieldError(input, checks[input.id]());
        });
        input.addEventListener('input', () => {
            if (input.closest('.auth-field').classList.contains('is-invalid')) {
                setFieldError(input, checks[input.id]());
            }
            hideAlert(alertBox);
        });
    });

    form.addEventListener('submit', async event => {
        event.preventDefault();
        hideAlert(alertBox);

        const errors = [email, password].map(input => {
            const message = checks[input.id]();
            setFieldError(input, message);
            return message ? input : null;
        }).filter(Boolean);

        if (errors.length) {
            errors[0].focus();
            showAlert(alertBox, 'error', 'Kontrollo fushat e shënuara më poshtë.');
            shake(card);
            return;
        }

        setLoading(submit, true, 'Hyr');
        const result = await authApi.login({
            email: email.value.trim(),
            password: password.value,
            remember: remember.checked
        });
        setLoading(submit, false, 'Hyr');

        if (result.ok) {
            if (remember.checked) {
                storage.set(REMEMBER_KEY, email.value.trim());
            } else {
                storage.remove(REMEMBER_KEY);
            }
            password.value = '';
            clearFieldError(password);
            showAlert(alertBox, 'success',
                'Të dhënat janë në rregull. Hyrja e vërtetë do të funksionojë sapo të lidhet serveri i Strehës.');
        } else {
            showAlert(alertBox, 'error', 'Email-i ose fjalëkalimi nuk përputhen.');
            shake(card);
        }
    });

    document.getElementById('forgotLink').addEventListener('click', event => {
        event.preventDefault();
        showAlert(alertBox, 'info',
            'Rivendosja e fjalëkalimit me email do të shtohet kur të lidhet serveri. Deri atëherë, na shkruaj te streha@support.com.');
    });

    document.getElementById('googleBtn').addEventListener('click', () => {
        showAlert(alertBox, 'info', 'Hyrja me Google nuk është aktivizuar ende.');
    });
})();
