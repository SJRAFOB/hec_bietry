// Duplique les cartes pour que le défilement automatique soit continu.
// On retire les id de la copie pour éviter les identifiants en double.
window.addEventListener('DOMContentLoaded', () => {
    const container = document.querySelector('.course-card-container');
    if (!container) return;
    const copie = container.innerHTML.replace(/\sid="[^"]*"/g, '');
    container.insertAdjacentHTML('beforeend', copie);
});
