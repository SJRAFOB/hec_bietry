// Page d'accueil : le header descend après 10 s (ou dès que l'on défile), puis reste fixe.
// Bouton pause / lecture pour la vidéo d'arrière-plan.
document.addEventListener('DOMContentLoaded', function () {
    var header = document.querySelector('header');
    if (header) {
        var vu = false;
        try { vu = sessionStorage.getItem('hec-header-vu') === '1'; } catch (e) {}

        var montrer = function () {
            header.classList.add('header-visible');
            try { sessionStorage.setItem('hec-header-vu', '1'); } catch (e) {}
        };

        var reduit = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (vu || reduit) {
            montrer();
        } else {
            var minuteur = setTimeout(montrer, 10000);
            window.addEventListener('scroll', function () {
                if (window.scrollY > 40) { clearTimeout(minuteur); montrer(); }
            }, { once: true, passive: true });
        }
    }

    var video = document.querySelector('.hero-video__media');
    var bouton = document.querySelector('.hero-video__pause');
    if (video && bouton) {
        if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            video.pause(); bouton.textContent = '▶'; bouton.setAttribute('aria-label', 'Lancer la vidéo');
        }
        bouton.addEventListener('click', function () {
            if (video.paused) { video.play(); bouton.textContent = '❚❚'; bouton.setAttribute('aria-label', 'Mettre la vidéo en pause'); }
            else { video.pause(); bouton.textContent = '▶'; bouton.setAttribute('aria-label', 'Lancer la vidéo'); }
        });
    }
});
