(() => {
    if (typeof StrehaAuth === 'undefined') {
        console.error('register.js: login.js duhet të ngarkohet para register.js');
        return;
    }

    const { authApi, validators, setFieldError, clearFieldError,
            showAlert, hideAlert, shake, initPasswordToggles, setLoading } = StrehaAuth;

    const shell = document.querySelector('.register-shell');
    const card = document.querySelector('.register-card');
    const alertBox = document.getElementById('registerAlert');
    const tabs = Array.from(document.querySelectorAll('.register-tab'));
    const forms = {
        guest: document.getElementById('guestForm'),
        host: document.getElementById('hostForm')
    };
    const panels = Array.from(document.querySelectorAll('.register-panel'));

    if (!shell || !forms.guest || !forms.host) return;

    initPasswordToggles(card);

    function setRole(role, { focus = false, updateUrl = true } = {}) {
        shell.dataset.role = role;
        hideAlert(alertBox);

        tabs.forEach(tab => {
            const active = tab.dataset.role === role;
            tab.setAttribute('aria-selected', String(active));
            tab.tabIndex = active ? 0 : -1;
            if (active && focus) tab.focus();
        });

        Object.entries(forms).forEach(([key, form]) => {
            form.hidden = key !== role;
        });

        panels.forEach(panel => {
            panel.hidden = panel.dataset.panel !== role;
        });

        if (updateUrl && window.history && history.replaceState) {
            const url = new URL(window.location.href);
            if (role === 'host') {
                url.searchParams.set('roli', 'mikprites');
            } else {
                url.searchParams.delete('roli');
            }
            history.replaceState(null, '', url);
        }
    }

    tabs.forEach((tab, index) => {
        tab.addEventListener('click', () => setRole(tab.dataset.role));

        tab.addEventListener('keydown', event => {
            if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
            event.preventDefault();
            const step = event.key === 'ArrowRight' ? 1 : -1;
            const next = tabs[(index + step + tabs.length) % tabs.length];
            setRole(next.dataset.role, { focus: true });
        });
    });

    const params = new URLSearchParams(window.location.search);
    if (params.get('roli') === 'mikprites' || window.location.hash === '#mikprites') {
        setRole('host', { updateUrl: false });
    }

    const STRENGTH_TEXT = [
        'Përdor shkronja, numra dhe një simbol.',
        'I dobët – shto më shumë karaktere.',
        'Mesatar – zgjate ose shto një simbol.',
        'I mirë – edhe pak dhe është i fortë.',
        'I fortë. Shumë mirë!'
    ];

    function passwordScore(value) {
        if (!value) return 0;
        let score = 0;
        if (value.length >= 8) score++;
        if (value.length >= 12) score++;
        if (/[a-z]/.test(value) && /[A-Z]/.test(value)) score++;
        if (/\d/.test(value)) score++;
        if (/[^A-Za-z0-9]/.test(value)) score++;
        if (value.length < 8) return 1;
        return Math.min(4, Math.max(1, score - 1));
    }

    document.querySelectorAll('.register-strength').forEach(meter => {
        const input = document.getElementById(meter.dataset.strengthFor);
        const text = meter.querySelector('.register-strength-text');
        input.addEventListener('input', () => {
            const level = passwordScore(input.value);
            meter.dataset.level = String(level);
            text.textContent = STRENGTH_TEXT[level];
        });
    });

    function checkInput(input) {
        const type = input.dataset.check;
        const label = input.dataset.label || 'Kjo fushë';

        switch (type) {
            case 'name':     return validators.name(input.value, label);
            case 'email':    return validators.email(input.value);
            case 'phone':    return validators.phone(input.value);
            case 'password': return validators.password(input.value);
            case 'required': return validators.required(input.value, label);
            case 'confirm': {
                const original = document.getElementById(input.dataset.match);
                if (!input.value) return 'Shkruaje fjalëkalimin edhe një herë.';
                return input.value === original.value ? '' : 'Fjalëkalimet nuk përputhen.';
            }
            case 'terms':
                return input.checked ? '' : 'Duhet t\'i pranosh kushtet për të vazhduar.';
            default:
                return '';
        }
    }

    function initForm(form) {
        const role = form.dataset.role;
        const inputs = Array.from(form.querySelectorAll('[data-check]'));
        const submit = form.querySelector('.auth-submit');

        inputs.forEach(input => {
            const isCheckbox = input.type === 'checkbox';

            if (isCheckbox) {
                input.addEventListener('change', () => setFieldError(input, checkInput(input)));
                return;
            }

            input.addEventListener('blur', () => {
                if (input.value !== '') setFieldError(input, checkInput(input));
            });

            input.addEventListener('input', () => {
                const field = input.closest('.auth-field');
                if (field && field.classList.contains('is-invalid')) {
                    setFieldError(input, checkInput(input));
                }
                if (input.dataset.check === 'password') {
                    const confirm = form.querySelector(`[data-match="${input.id}"]`);
                    if (confirm && confirm.value) setFieldError(confirm, checkInput(confirm));
                }
            });
        });

        form.addEventListener('submit', async event => {
            event.preventDefault();
            hideAlert(alertBox);

            const invalid = inputs.filter(input => {
                const message = checkInput(input);
                setFieldError(input, message);
                return Boolean(message);
            });

            if (invalid.length) {
                invalid[0].focus();
                showAlert(alertBox, 'error',
                    invalid.length === 1
                        ? 'Një fushë ka nevojë për vëmendje.'
                        : `${invalid.length} fusha kanë nevojë për vëmendje.`);
                shake(card);
                return;
            }

            const data = Object.fromEntries(new FormData(form).entries());
            delete data.confirmPassword;
            data.role = role;
            data.phone = `${data.countryCode} ${data.phone.trim()}`;
            delete data.countryCode;

            const idle = submit.dataset.idle;
            setLoading(submit, true, idle);
            const result = await authApi.register(data);
            setLoading(submit, false, idle);

            if (result.ok) {
                const name = data.firstName.trim();
                showAlert(alertBox, 'success', role === 'host'
                    ? `Faleminderit, ${name}! Të dhënat e mikpritësit janë në rregull. Llogaria do të ruhet vërtet sapo të lidhet serveri.`
                    : `Faleminderit, ${name}! Të dhënat janë në rregull. Llogaria do të ruhet vërtet sapo të lidhet serveri.`);
                form.reset();
                inputs.forEach(clearFieldError);
                form.querySelectorAll('.register-strength').forEach(meter => {
                    meter.dataset.level = '0';
                    meter.querySelector('.register-strength-text').textContent = STRENGTH_TEXT[0];
                });
                alertBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            } else {
                showAlert(alertBox, 'error', 'Diçka nuk shkoi. Provo përsëri pas pak.');
            }
        });
    }

    initForm(forms.guest);
    initForm(forms.host);

    document.querySelectorAll('.register-terms-link').forEach(link => {
        link.addEventListener('click', event => {
            event.preventDefault();
            showAlert(alertBox, 'info', 'Faqja e kushteve do të shtohet së shpejti.');
        });
    });
})();
