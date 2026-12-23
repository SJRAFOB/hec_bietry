function toggleFaq(el) {
    const item = el.parentElement;
    item.classList.toggle('open');
    el.querySelector('span').textContent = item.classList.contains('open') ? '−' : '+';
    el.setAttribute('aria-expanded', item.classList.contains('open') ? 'true' : 'false');
}

// FAQ utilisable au clavier (Tab, Entrée, Espace) et par les lecteurs d'écran.
document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.faq-question').forEach(function (q) {
        q.setAttribute('role', 'button');
        q.setAttribute('tabindex', '0');
        q.setAttribute('aria-expanded', 'false');
        q.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleFaq(q); }
        });
    });
});
