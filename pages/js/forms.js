// Formulaires : validation côté navigateur + affichage des messages.
// - Version HTML (action="#") : contact et candidature s'ouvrent dans WhatsApp, message pré-rempli.
// - Version PHP : le serveur renvoie ?ok=1 ou ?erreur=code, affichés ici.
document.addEventListener('DOMContentLoaded', function () {
    var MESSAGES = {
        ok_contact: 'Merci ! Votre message a bien été envoyé.',
        ok_candidature: 'Votre candidature a bien été enregistrée.',
        ok_inscription: 'Compte créé. Vous pouvez maintenant vous connecter.',
        ok_connexion: 'Connexion réussie.',
        err_champs: 'Veuillez remplir tous les champs obligatoires.',
        err_email: 'Adresse e-mail invalide.',
        err_mdp_court: 'Le mot de passe doit contenir au moins 8 caractères.',
        err_mdp_diff: 'Les deux mots de passe ne sont pas identiques.',
        err_existe: 'Un compte existe déjà avec cet e-mail.',
        err_identifiants: 'E-mail ou mot de passe incorrect.',
        err_serveur: 'Une erreur est survenue. Réessayez plus tard.',
        wa: "Ouverture de WhatsApp… Il ne vous reste qu'à appuyer sur « Envoyer ».",
        demo: "Mode démonstration : ce formulaire n'est pas encore relié à un serveur (voir la version PHP)."
    };

    function afficher(form, type, texte) {
        var zone = form.querySelector('.form-msg');
        if (!zone) return;
        zone.className = 'form-msg ' + type;
        zone.textContent = texte;
    }

    var NUMERO_WHATSAPP = '2250709746755';

    // Construit le texte WhatsApp à partir des champs du formulaire.
    function messageWhatsApp(form, nom) {
        var lignes = [nom === 'candidature' ? 'Bonjour, je souhaite candidater à HEC Biétry.' : 'Bonjour HEC Biétry,'];
        form.querySelectorAll('input, select, textarea').forEach(function (c) {
            if (!c.name || c.type === 'hidden' || c.type === 'file' || c.type === 'password' || c.type === 'checkbox' || c.type === 'submit') return;
            var valeur = c.tagName === 'SELECT' ? c.options[c.selectedIndex].text : c.value.trim();
            if (!valeur) return;
            var lab = c.id ? form.querySelector('label[for="' + c.id + '"]') : null;
            var titre = lab ? lab.textContent.trim().replace(/\s*\*$/, '') : c.name;
            lignes.push(titre + ' : ' + valeur);
        });
        return lignes.join('\n');
    }

    var params = new URLSearchParams(window.location.search);

    document.querySelectorAll('form[data-form]').forEach(function (form) {
        var nom = form.getAttribute('data-form');
        form.noValidate = true; // on affiche nos propres messages (sans JS, la validation du navigateur reste active)

        if (params.get('ok')) afficher(form, 'ok', MESSAGES['ok_' + nom] || MESSAGES.ok_contact);
        if (params.get('erreur')) afficher(form, 'err', MESSAGES['err_' + params.get('erreur')] || MESSAGES.err_serveur);

        form.addEventListener('submit', function (e) {
            var erreur = null;
            var champs = form.querySelectorAll('input, select, textarea');
            for (var i = 0; i < champs.length; i++) {
                var c = champs[i];
                if (c.required && !c.value.trim()) { erreur = 'err_champs'; c.focus(); break; }
                if (c.type === 'email' && c.value && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(c.value)) { erreur = 'err_email'; c.focus(); break; }
            }
            var mdp = form.querySelector('input[name="password"]');
            var conf = form.querySelector('input[name="password_confirm"]');
            if (!erreur && conf) {
                if (mdp.value.length < 8) erreur = 'err_mdp_court';
                else if (mdp.value !== conf.value) erreur = 'err_mdp_diff';
            }
            if (erreur) {
                e.preventDefault();
                afficher(form, 'err', MESSAGES[erreur]);
                return;
            }
            if (form.getAttribute('action') === '#') {
                e.preventDefault();
                if (nom === 'contact' || nom === 'candidature') {
                    var url = 'https://wa.me/' + NUMERO_WHATSAPP + '?text=' + encodeURIComponent(messageWhatsApp(form, nom));
                    afficher(form, 'ok', MESSAGES.wa);
                    if (!window.open(url, '_blank', 'noopener')) window.location.href = url;
                } else {
                    afficher(form, 'ok', MESSAGES.demo);
                }
            }
        });
    });
});
