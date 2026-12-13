// ============================================================
// data.js - të gjitha listimet e Strehës, në një vend.
// Është një varg (array) me 6 objekte, një për çdo listim.
// listings.html dhe listing.html i marrin të dhënat nga këtu.
// ============================================================

const LISTINGS = [
    {
        id: 1,
        title: 'Apartament në qendër',
        city: 'Prishtinë',
        country: 'Kosovë',
        type: 'Apartament',
        term: 'short',          // 'short' = afatshkurtër (€/natë), 'long' = afatgjatë (€/muaj)
        price: 35,
        guests: 3,
        headline: 'Apartament i ndritshëm, dy hapa nga Sheshi Nënë Tereza.',
        description: 'Ideal për vizita të shkurtra në kryeqytet. Kafenetë, restorantet dhe muzetë janë në distancë ecjeje, ndërsa apartamenti mbetet i qetë gjatë natës.',
        features: ['WiFi', 'Kuzhinë e kompletuar', 'Klimë', 'Lavatriçe', 'Ashensor']
    },
    {
        id: 2,
        title: 'Banesë me dy dhoma',
        city: 'Tiranë',
        country: 'Shqipëri',
        type: 'Banesë',
        term: 'long',
        price: 320,
        guests: 4,
        headline: 'Banesë komode për qëndrim mujor në zemër të Tiranës.',
        description: 'Dy dhoma gjumi, sallon i madh dhe ballkon. E përshtatshme për studentë, punëtorë në distancë apo familje që qëndrojnë disa muaj.',
        features: ['WiFi', 'Kuzhinë e kompletuar', 'Ballkon', 'Ngrohje qendrore', 'Lavatriçe']
    },
    {
        id: 3,
        title: 'Shtëpi e vjetër me oborr',
        city: 'Prizren',
        country: 'Kosovë',
        type: 'Shtëpi',
        term: 'short',
        price: 48,
        guests: 6,
        headline: 'Shtëpi tradicionale me oborr, pranë Shadërvanit.',
        description: 'Mure guri, dysheme druri dhe një oborr i gjelbër për mëngjeset. Nga këtu ngjitesh në Kalanë e Prizrenit për më pak se 15 minuta.',
        features: ['WiFi', 'Oborr', 'Parking', 'Kuzhinë e kompletuar', 'Oxhak']
    },
    {
        id: 4,
        title: 'Kabinë në mal',
        city: 'Bjeshkët e Nemuna',
        country: 'Kosovë',
        type: 'Kabinë',
        term: 'short',
        price: 60,
        guests: 4,
        headline: 'Kabinë druri mes pishave, larg zhurmës së qytetit.',
        description: 'Shtigje ecjeje fillojnë që nga dera. Në dimër kabina ngrohet me sobë druri, ndërsa në verë pamja nga tarraca është pjesa më e mirë e ditës.',
        features: ['Sobë druri', 'Tarracë', 'Parking', 'Zgarë', 'Shtigje ecjeje']
    },
    {
        id: 5,
        title: 'Studio pranë universitetit',
        city: 'Prishtinë',
        country: 'Kosovë',
        type: 'Studio',
        term: 'long',
        price: 250,
        guests: 1,
        headline: 'Studio e mobiluar për studentë, 5 minuta nga kampusi.',
        description: 'Gjithçka që të duhet për një semestër: tavolinë pune, internet i shpejtë dhe kuzhinë e vogël. Rryma dhe uji janë të përfshira në çmim.',
        features: ['WiFi i shpejtë', 'Tavolinë pune', 'Kuzhinë e vogël', 'Ngrohje', 'Shpenzimet të përfshira']
    },
    {
        id: 6,
        title: 'Ereniku Alpine Cabin',
        city: 'Junik',
        country: 'Kosovë',
        type: 'Vilë malore',
        term: 'short',
        price: 70,
        guests: 8,
        headline: 'Kjo vilë, e vendosur në Junik, jep një përvojë unike në natyrë.',
        description: 'Qëndro në zemër të natyrës, me një pamje të bukur të maleve. Vila ka hapësirë për grupe dhe familje, me oxhak për mbrëmjet e ftohta.',
        features: ['WiFi', 'Kuzhinë e kompletuar', 'TV', 'Oxhak', 'Parking']
    }
];


// Gjen listimin me këtë id. Nëse s'e gjen, kthen null.
// (id vjen nga URL-ja si tekst "3", prandaj e kthejmë në numër me Number)
function findListing(id) {
    for (let i = 0; i < LISTINGS.length; i++) {
        if (LISTINGS[i].id === Number(id)) {
            return LISTINGS[i];
        }
    }
    return null;
}

// "Afatshkurtër" ose "Afatgjatë"
function termLabel(listing) {
    if (listing.term === 'short') {
        return 'Afatshkurtër';
    }
    return 'Afatgjatë';
}

// "natë" ose "muaj"
function priceUnit(listing) {
    if (listing.term === 'short') {
        return 'natë';
    }
    return 'muaj';
}

// Krijon HTML-në e një karte, njësoj si kartat në index.html
function cardHTML(listing) {
    return '<article class="card">' +
               '<a href="listing.html?id=' + listing.id + '">' +
                   '<div class="card-img placeholder"></div>' +
                   '<span class="card-tag">' + termLabel(listing) + '</span>' +
                   '<h3>' + listing.title + '</h3>' +
                   '<p>' + listing.city + ' &middot; ' + listing.type + '</p>' +
                   '<p class="card-price"><strong>€' + listing.price + '</strong> / ' + priceUnit(listing) + '</p>' +
               '</a>' +
           '</article>';
}
