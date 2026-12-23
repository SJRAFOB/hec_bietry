(function () {
    'use strict';
    var PAR_PAGE = 9;
    var boutons = document.querySelectorAll('.filtre');
    var plus = document.getElementById('posts-plus');
    if (!boutons.length) return;
    var filtre = 'tout';
    var visibles = PAR_PAGE;

    function appliquer() {
        var articles = document.querySelectorAll('.post');
        var n = 0, restants = 0;
        articles.forEach(function (a) {
            var ok = filtre === 'tout' || a.getAttribute('data-cat') === filtre;
            if (!ok) { a.hidden = true; return; }
            n++;
            a.hidden = n > visibles;
            if (n > visibles) restants++;
        });
        if (plus) plus.hidden = restants === 0;
    }

    boutons.forEach(function (b) {
        b.addEventListener('click', function () {
            filtre = b.getAttribute('data-filtre');
            visibles = PAR_PAGE;
            boutons.forEach(function (x) { x.classList.toggle('actif', x === b); });
            appliquer();
        });
    });
    if (plus) plus.addEventListener('click', function () { visibles += PAR_PAGE; appliquer(); });
    appliquer();
})();
