// Header : devient plus petit dès que l'on défile + menu burger sur petit écran
document.addEventListener('DOMContentLoaded', function () {
    var header = document.querySelector('header');
    var bouton = document.querySelector('.burger');
    var menu = document.getElementById('menu');

    // Compact à partir de 40 px de défilement, retour à la normale sous 10 px (évite les clignotements)
    if (header) {
        var compact = false;
        var majHeader = function () {
            var y = window.scrollY;
            if (!compact && y > 40) { compact = true; header.classList.add('header-compact'); }
            else if (compact && y < 10) { compact = false; header.classList.remove('header-compact'); }
        };
        window.addEventListener('scroll', majHeader, { passive: true });
        majHeader();
    }

    if (!bouton || !menu) return;

    function basculer() {
        var ouvert = menu.classList.toggle('open');
        if (header) header.classList.toggle('menu-ouvert', ouvert);
        bouton.setAttribute('aria-expanded', ouvert ? 'true' : 'false');
        bouton.setAttribute('aria-label', ouvert ? 'Fermer le menu' : 'Ouvrir le menu');
    }

    bouton.addEventListener('click', basculer);
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && menu.classList.contains('open')) {
            basculer();
            bouton.focus();
        }
    });
});
