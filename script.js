// --- BASE DE DONNÉES DE SIMULATION DE DISTANCE (Prix de base en Francs Congolais) ---
// On simule une matrice de prix forfaitaires entre communes
const tarifsCommunes = {
    "gombe": { "gombe": 40000, "ngaliema": 65000, "limete": 55000, "bandal": 50000, "kasa-vubu": 45000, "kitambo": 45000, "masina": 90000 },
    "ngaliema": { "gombe": 65000, "ngaliema": 40000, "limete": 80000, "bandal": 50000, "kasa-vubu": 60000, "kitambo": 45000, "masina": 120000 },
    "limete": { "gombe": 55000, "ngaliema": 80000, "limete": 35000, "bandal": 55000, "kasa-vubu": 45000, "kitambo": 60000, "masina": 60000 },
    "bandal": { "gombe": 50000, "ngaliema": 50000, "limete": 55000, "bandal": 35000, "kasa-vubu": 40000, "kitambo": 40000, "masina": 95000 },
    "kasa-vubu": { "gombe": 45000, "ngaliema": 60000, "limete": 45000, "bandal": 40000, "kasa-vubu": 35000, "kitambo": 45000, "masina": 85000 },
    "kitambo": { "gombe": 45000, "ngaliema": 45000, "limete": 60000, "bandal": 40000, "kasa-vubu": 45000, "kitambo": 35000, "masina": 100000 },
    "masina": { "gombe": 90000, "ngaliema": 120000, "limete": 60000, "bandal": 95000, "kasa-vubu": 85000, "kitambo": 100000, "masina": 45000 }
};

// Multiplicateurs selon la taille du camion/volume sélectionné
const multiplicateursVolume = {
    "petit": 1.0,  // Prix de base
    "moyen": 1.5,  // +50% pour un Canter
    "grand": 2.2   // +120% pour un grand camion remorque
};

// --- GESTION DE L'ESTIMATION ET DU CALCUL ---
const moveForm = document.getElementById('moveForm');
const priceResult = document.getElementById('priceResult');
const computedPriceSpan = document.getElementById('computedPrice');

moveForm.addEventListener('submit', function(e) {
    e.preventDefault(); // Empêche le rechargement de la page

    const depart = document.getElementById('depart').value;
    const destination = document.getElementById('destination').value;
    const volume = document.getElementById('volume').value;

    // Récupération du prix de base
    let prixBase = tarifsCommunes[depart]?.[destination] || 50000; // 50k par défaut si non trouvé
    let multiplicateur = multiplicateursVolume[volume] || 1.0;

    // Calcul final
    let prixFinal = prixBase * multiplicateur;

    // Affichage stylisé du prix au format Congolais (FC)
    computedPriceSpan.innerText = prixFinal.toLocaleString('fr-FR') + " FC";
    
    // Rendre le bloc visible
    priceResult.classList.remove('hidden');
    
    // Scroll automatique fluide vers le prix calculé
    priceResult.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

// --- GESTION DE LA COMMANDE (MODALE STYLE YANGO) ---
const btnCommander = document.getElementById('btnCommander');
const orderModal = document.getElementById('orderModal');
const closeModal = document.querySelector('.close-modal');
const btnCancelOrder = document.getElementById('btnCancelOrder');

// Ouvrir l'écran de recherche de chauffeur
btnCommander.addEventListener('click', function() {
    const departTxt = document.getElementById('depart').options[document.getElementById('depart').selectedIndex].text;
    const destTxt = document.getElementById('destination').options[document.getElementById('destination').selectedIndex].text;
    
    // Remplir le résumé dans la modale
    document.getElementById('summaryRoute').innerText = `${departTxt} ➔ ${destTxt}`;
    document.getElementById('summaryPrice').innerText = computedPriceSpan.innerText;

    // Afficher la modale
    orderModal.classList.remove('hidden');
});

// Fermer la modale (croix ou bouton annuler)
function fermerModale() {
    orderModal.classList.add('hidden');
}
closeModal.addEventListener('click', fermerModale);
btnCancelOrder.addEventListener('click', fermerModale);

// --- FORMULAIRE DE CONTACT ---
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Merci pour votre message ! Notre équipe Kin-Déménagement vous répondra par email ou WhatsApp sous 24 heures.');
    this.reset();
});

// --- ANIMATION INTERACTIVE : Souligner le menu actif au scroll ---
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-item');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
            current = section.getAttribute('id');
        }
    });

    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href').includes(current)) {
            item.classList.add('active');
        }
    });
});