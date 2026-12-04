const slider = document.querySelector('.slider');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

if (slider && prevBtn && nextBtn) {
    const step = () => {
        const card = slider.querySelector('.card');
        return card ? card.offsetWidth + 25 : 300;
    };

    nextBtn.addEventListener('click', () => {
        slider.scrollBy({ left: step(), behavior: 'smooth' });
    });

    prevBtn.addEventListener('click', () => {
        slider.scrollBy({ left: -step(), behavior: 'smooth' });
    });
}
