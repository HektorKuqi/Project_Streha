// ============================================================
// listings.js - faqja "Listimet" (listings.html)
// 1) lexon kërkimin nga URL-ja, p.sh. listings.html?Ku=Prishtinë&Kush=2
// 2) zgjedh vetëm listimet që përputhen
// 3) i shfaq si karta
// ============================================================

// ---------- 1) Lexo kërkimin nga URL-ja ----------
const params = new URLSearchParams(window.location.search);

let searchCity = params.get('Ku');        // null nëse s'është kërkuar
let searchGuests = params.get('Kush');
let searchTerm = params.get('Afati');

if (searchCity === null) { searchCity = ''; }
if (searchGuests === null) { searchGuests = ''; }
if (searchTerm === null) { searchTerm = ''; }

// mbush formën me atë që u kërkua
document.getElementById('Ku').value = searchCity;
document.getElementById('Kush').value = searchGuests;
document.getElementById('Afati').value = searchTerm;


// ---------- 2) Zgjidh listimet që përputhen ----------
let html = '';
let count = 0;

for (let i = 0; i < LISTINGS.length; i++) {
    const listing = LISTINGS[i];
    let matches = true;

    // qyteti: "prishtinë" gjen "Prishtinë" (krahasojmë me shkronja të vogla)
    if (searchCity !== '' && !listing.city.toLowerCase().includes(searchCity.toLowerCase())) {
        matches = false;
    }

    // personat: hiq vendet që janë shumë të vogla
    if (searchGuests !== '' && listing.guests < Number(searchGuests)) {
        matches = false;
    }

    // afati: afatshkurtër ose afatgjatë
    if (searchTerm !== '' && listing.term !== searchTerm) {
        matches = false;
    }

    if (matches) {
        html = html + cardHTML(listing);
        count = count + 1;
    }
}


// ---------- 3) Shfaq rezultatet ----------
document.getElementById('results').innerHTML = html;

// nëse u bë kërkim, ndrysho titullin dhe trego "Pastro filtrat"
if (searchCity !== '' || searchGuests !== '' || searchTerm !== '') {
    document.getElementById('resultsTitle').textContent = 'Rezultatet e kërkimit: ' + count;
    document.getElementById('clearFilters').hidden = false;
}

// nëse s'u gjet asgjë, shfaq mesazhin
if (count === 0) {
    document.getElementById('noResults').hidden = false;
}
