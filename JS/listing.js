// ============================================================
// listing.js - faqja e një listimi (listing.html?id=3)
// 1) lexon id-në nga URL-ja
// 2) gjen listimin në data.js dhe mbush faqen me të dhënat e tij
// 3) forma e rezervimit: kontrollon datat dhe llogarit çmimin
// ============================================================

// ---------- 1) Lexo id-në nga URL-ja ----------
const params = new URLSearchParams(window.location.search);
const id = params.get('id');                 // p.sh. "3"


// ---------- 2) Gjej listimin dhe mbush faqen ----------
const listing = findListing(id);             // funksioni është në data.js

if (listing === null) {
    // id mungon ose është e gabuar, p.sh. listing.html?id=99
    document.getElementById('listingContent').hidden = true;
    document.getElementById('notFound').hidden = false;
} else {
    document.title = listing.title + ' - Streha';

    document.getElementById('listingTitle').textContent = listing.title;
    document.getElementById('listingLocation').textContent = listing.city + ', ' + listing.country;
    document.getElementById('listingType').textContent = listing.type + ' · ' + termLabel(listing) + ' · deri në ' + listing.guests + ' persona';
    document.getElementById('listingHeadline').textContent = listing.headline;
    document.getElementById('listingDescription').textContent = listing.description;
    document.getElementById('listingPrice').textContent = '€' + listing.price;
    document.getElementById('listingUnit').textContent = priceUnit(listing);

    // lista "Përmban": një <li> për çdo veçori
    let featuresHTML = '';
    for (let i = 0; i < listing.features.length; i++) {
        featuresHTML = featuresHTML + '<li>' + listing.features[i] + '</li>';
    }
    document.getElementById('listingFeatures').innerHTML = featuresHTML;
}


// ---------- 3) Forma e rezervimit ----------
const bookingForm = document.getElementById('bookingForm');
const message = document.getElementById('bookingMessage');

function showMessage(text, type) {
    message.textContent = text;
    message.className = 'booking-message ' + type;   // 'error' = e kuqe, 'success' = e gjelbër
    message.hidden = false;
}

bookingForm.addEventListener('submit', function (event) {
    event.preventDefault();   // pa server, nuk e dërgojmë askund

    const from = document.getElementById('Nga').value;    // p.sh. "2027-01-10"
    const to = document.getElementById('Deri').value;
    const guests = Number(document.getElementById('Persona').value);

    if (from === '' || to === '') {
        showMessage('Zgjidh datën e ardhjes dhe të largimit.', 'error');
        return;
    }

    if (to <= from) {
        showMessage('Data "Deri" duhet të jetë pas datës "Nga".', 'error');
        return;
    }

    if (guests < 1 || guests > listing.guests) {
        showMessage('Ky vend pranon nga 1 deri në ' + listing.guests + ' persona.', 'error');
        return;
    }

    // Sa net ka mes dy datave?
    // Zbritja e dy datave jep milisekonda; një ditë = 1000 * 60 * 60 * 24 ms.
    const oneDay = 1000 * 60 * 60 * 24;
    const nights = Math.round((new Date(to) - new Date(from)) / oneDay);

    let total;
    let text;

    if (listing.term === 'short') {
        // afatshkurtër: net x çmimi
        total = nights * listing.price;
        text = nights + ' netë × €' + listing.price;
    } else {
        // afatgjatë: muaj x çmimi (30 net = 1 muaj, rrumbullakuar lart me Math.ceil)
        const months = Math.ceil(nights / 30);
        total = months * listing.price;
        text = months + ' muaj × €' + listing.price;
    }

    showMessage('Faleminderit! Kërkesa për rezervim u dërgua. ' + text + ' = €' + total + '.', 'success');
    bookingForm.reset();
});
