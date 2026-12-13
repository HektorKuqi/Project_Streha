// ============================================================
// script.js - kontrolli i formës së kërkimit
// (përdoret në index.html dhe listings.html)
// Nëse data "Deri" është para datës "Kur", forma nuk dërgohet.
// ============================================================

const searchForm = document.querySelector('.search');

if (searchForm) {
    searchForm.addEventListener('submit', function (event) {
        const from = document.getElementById('Kur').value;
        const to = document.getElementById('Deri').value;

        // datat vijnë si tekst "2027-01-10", kështu që mund t'i krahasojmë direkt
        if (from !== '' && to !== '' && to <= from) {
            event.preventDefault();   // ndalo dërgimin e formës
            alert('Data "Deri" duhet të jetë pas datës "Kur".');
        }
    });
}
