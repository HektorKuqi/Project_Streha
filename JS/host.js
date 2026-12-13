// ============================================================
// host.js - kalkulatori "Sa mund të fitosh?" në host.html
// muaj = çmimi x net,  vit = muaj x 12
// ============================================================

const calcPrice = document.getElementById('calcPrice');
const calcNights = document.getElementById('calcNights');

function updateCalculator() {
    const price = Number(calcPrice.value);
    const nights = Number(calcNights.value);

    const month = price * nights;
    const year = month * 12;

    document.getElementById('calcNightsValue').textContent = nights;
    document.getElementById('calcMonth').textContent = '€' + month;
    document.getElementById('calcYear').textContent = '€' + year;
}

// 'input' ndodh sa herë që ndryshon vlera (çdo shkronjë, çdo lëvizje e rrëshqitësit)
calcPrice.addEventListener('input', updateCalculator);
calcNights.addEventListener('input', updateCalculator);

updateCalculator();   // llogarit një herë kur hapet faqja
