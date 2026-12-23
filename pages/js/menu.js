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

/* ==========================================================
   Animations : apparition au défilement, compteurs, barre de progression
   (les styles sont dans header.css ; rien ne bouge si l'utilisateur
   a demandé moins d'animations)
   ========================================================== */
(function () {
    'use strict';
    var reduit = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Barre de progression de lecture
    var barre = document.createElement('div');
    barre.className = 'progression';
    barre.setAttribute('aria-hidden', 'true');
    document.body.appendChild(barre);
    function majBarre() {
        var h = document.documentElement.scrollHeight - window.innerHeight;
        barre.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, window.pageYOffset / h) : 0) + ')';
    }
    window.addEventListener('scroll', majBarre, { passive: true });
    window.addEventListener('resize', majBarre);
    majBarre();

    if (reduit || !('IntersectionObserver' in window)) return;

    // Compteur animé : "+35 000" compte de 0 à 35 000
    function compter(el) {
        var m = el.textContent.match(/^(\D*)([\d\s\u00a0]+)(.*)$/);
        if (!m) return;
        var cible = parseInt(m[2].replace(/[\s\u00a0]/g, ''), 10);
        if (!cible) return;
        var debut = null, duree = 1400;
        function pas(t) {
            if (debut === null) debut = t;
            var p = Math.min(1, (t - debut) / duree);
            var v = Math.round(cible * (1 - Math.pow(1 - p, 3)));
            el.textContent = m[1] + String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + m[3];
            if (p < 1) requestAnimationFrame(pas);
        }
        requestAnimationFrame(pas);
    }

    var CIBLES = [
        '.bloc > h2', '.bloc > .surtitre', '.bloc > .intro', '.bande > h2', '.bande > .surtitre',
        '.carte', '.post', '.chiffres__liste > div', '.duo > *', '.cta > *', '.fil-bloc',
        '.niveau-card', '.condition-card', '.date-card', '.etape-card', '.faq-item', '.gallery-item',
        '.vie-card', '.contact-info-item', '.stat-item', '.affiche', '.video-carte', '.program-item',
        '.contact-form', '.candidature-form', '.aide', '.card', '.auth-card', '.map-frame',
        '.section > h2', '.section > p', '.section > ul', '.map-container', '.contact-info', '.marque-img',
        '.points li', '.puces li', '.une', '.entt > *', '.esp > *', '.courses > h1', '.faq-list', '.cartes--campus .carte'
    ].join(',');

    var els = document.querySelectorAll(CIBLES);
    var vus = new Map();   // parent -> nombre d'éléments déjà décalés (pour l'effet cascade)
    els.forEach(function (el) {
        if (el.closest('.hero-video, header, footer, .scroll-wrapper')) return;   // les cartes qui défilent à l'horizontale gardent leur propre effet
        var n = vus.get(el.parentNode) || 0;
        vus.set(el.parentNode, n + 1);
        el.style.setProperty('--d', (Math.min(n, 6) * 0.09).toFixed(2) + 's');
        el.classList.add('reveal');
    });

    var io = new IntersectionObserver(function (entrees) {
        entrees.forEach(function (e) {
            if (!e.isIntersecting) return;
            var el = e.target;
            io.unobserve(el);
            el.classList.add('visible');
            var strong = el.matches('.chiffres__liste > div') ? el.querySelector('strong') : null;
            if (strong) compter(strong);
            // une fois apparu, on retire les classes pour que le survol (transform) reprenne la main
            setTimeout(function () {
                el.classList.remove('reveal', 'visible');
                el.style.removeProperty('--d');
            }, 1300);
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

    document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
    // En dernier : si quelque chose a échoué avant, le contenu reste visible
    document.documentElement.classList.add('anim');
})();

/* Menu déroulant « Formation » : bouton ▾ (clavier, tactile), fermeture au clic ailleurs / Échap */
(function () {
    document.addEventListener('DOMContentLoaded', function () {
        var li = document.querySelector('.menu li.deroulant');
        if (!li) return;
        var bt = li.querySelector('.sous-bascule');
        if (!bt) return;
        function regler(ouvert) {
            li.classList.toggle('ouvert', ouvert);
            bt.setAttribute('aria-expanded', ouvert ? 'true' : 'false');
        }
        bt.addEventListener('click', function (e) {
            e.stopPropagation();
            regler(!li.classList.contains('ouvert'));
        });
        document.addEventListener('click', function (e) { if (!li.contains(e.target)) regler(false); });
        document.addEventListener('keydown', function (e) { if (e.key === 'Escape') regler(false); });
    });
})();
