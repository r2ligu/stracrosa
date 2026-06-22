const burger = document.querySelector('.burger');
const menu = document.querySelector('.menu');
if (burger && menu) {
  burger.addEventListener('click', () => menu.classList.toggle('open'));
}

const choices = document.querySelectorAll('.choice');
const result = document.querySelector('.result');
const copy = {
  degustazione: 'Itinerario consigliato: Cantina Alta → Cascina del Crinale → Vigna Rossa. Tre soste brevi, pensate per assaggiare vini diversi senza perdere il senso del percorso.',
  panorama: 'Itinerario consigliato: salita al Crinale → Belvedere delle Röse → discesa verso il borgo. La quota diventa parte dell’esperienza.',
  famiglie: 'Itinerario consigliato: tratto breve tra borgo, vigneti bassi e area picnic. Percorso leggero, leggibile e adatto a una visita lenta.'
};
choices.forEach(btn => {
  btn.addEventListener('click', () => {
    choices.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    result.textContent = copy[btn.dataset.type];
  });
});