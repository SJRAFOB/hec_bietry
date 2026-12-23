// Carrousels des filières : défilement infini, sans coupure ni blanc.
// Chaque série de cartes est dupliquée une fois ; l'animation avance exactement de la largeur
// d'une série (mesurée en pixels), puis recommence : la boucle est invisible.
// Les copies n'ont pas d'id et sont masquées aux lecteurs d'écran.
window.addEventListener('DOMContentLoaded', () => {
    const conteneurs = document.querySelectorAll('.course-card-container');
    if (!conteneurs.length) return;

    conteneurs.forEach((conteneur) => {
        const originales = Array.from(conteneur.children);
        if (!originales.length) return;
        originales.forEach((carte) => {
            const copie = carte.cloneNode(true);
            copie.removeAttribute('id');
            copie.querySelectorAll('[id]').forEach((e) => e.removeAttribute('id'));
            copie.setAttribute('aria-hidden', 'true');
            copie.querySelectorAll('a').forEach((a) => a.setAttribute('tabindex', '-1'));
            conteneur.appendChild(copie);
        });
    });

    // Distance d'une boucle = écart entre la 1re carte et sa copie ; vitesse constante (~60 px/s)
    function mesurer() {
        conteneurs.forEach((conteneur) => {
            const n = conteneur.children.length / 2;
            const distance = conteneur.children[n].offsetLeft - conteneur.children[0].offsetLeft;
            if (distance > 0) {
                conteneur.style.setProperty('--boucle', '-' + distance + 'px');
                conteneur.style.setProperty('--duree', Math.round(distance / 60) + 's');
            }
        });
    }
    mesurer();
    window.addEventListener('resize', mesurer);
    window.addEventListener('load', mesurer);
});
