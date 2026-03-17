const bouton = document.getElementById('monBouton');
const champTexte = document.getElementById('nomUtilisateur');
const listeUl = document.getElementById('maListe');
const themeToggle = document.getElementById('themeToggle');
const boutonNettoyer = document.getElementById('nettoyer');

function mettreAJourProgres() {
    const total = document.querySelectorAll('li').length;
    const terminees = document.querySelectorAll('li.termine').length;
    const barre = document.getElementById('barre');
    const stats = document.getElementById('stats');
    
    let pourcentage = total === 0 ? 0 : Math.round((terminees / total) * 100);
    
    barre.style.width = pourcentage + "%";
    stats.innerText = pourcentage + "% complété";

    if (pourcentage === 100 && total > 0) {
        confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 }
        });
    }
}

function ajouterElement(texte, estTermine = false) {
    const nouvelleTache = document.createElement('li');
    nouvelleTache.innerText = texte;
    if (estTermine) nouvelleTache.classList.add('termine');

    nouvelleTache.addEventListener('click', () => {
        nouvelleTache.classList.toggle('termine');
        sauvegarder();
        mettreAJourProgres();
    });

    listeUl.appendChild(nouvelleTache);
    mettreAJourProgres();
}

function sauvegarder() {
    const taches = [];
    document.querySelectorAll('li').forEach(li => {
        taches.push({
            texte: li.innerText,
            termine: li.classList.contains('termine')
        });
    });
    localStorage.setItem('mesTachesProFinal', JSON.stringify(taches));
}

function chargerTaches() {
    const sauve = JSON.parse(localStorage.getItem('mesTachesProFinal'));
    if (sauve) {
        sauve.forEach(t => ajouterElement(t.texte, t.termine));
    }
}

bouton.addEventListener('click', () => {
    if (champTexte.value !== "") {
        ajouterElement(champTexte.value);
        sauvegarder();
        champTexte.value = "";
    }
});

themeToggle.addEventListener('click', () => {
    const dark = document.documentElement.getAttribute('data-theme') === 'dark';
    document.documentElement.setAttribute('data-theme', dark ? 'light' : 'dark');
    themeToggle.innerText = dark ? "🌙 Mode Sombre" : "☀️ Mode Clair";
});

boutonNettoyer.addEventListener('click', () => {
    document.querySelectorAll('li.termine').forEach(tache => tache.remove());
    sauvegarder();
    mettreAJourProgres();
});

chargerTaches();
