// =========================================================
// CartoDrone — script.js (À ÉCRIRE)
// Un seul script pour toutes les pages : il est chargé partout.
// Chaque partie commence donc par vérifier que ses éléments existent :
// sur les pages où ils sont absents, querySelector renvoie null,
// et null.addEventListener(…) casse tout le reste du script.
//
// Règles du jeu (comme au sprint 1) :
// - const par défaut, let si la valeur change, jamais var ; === plutôt que == ;
// - addEventListener, jamais onclick="…" dans le HTML ;
// - classes plutôt que style : le JS décide QUAND, le CSS décide COMMENT ;
// - textContent plutôt qu'innerHTML pour afficher des données ;
// - noms en français et en camelCase (boutonMenu, afficherResultat) ;
// - des fonctions courtes, commentées : expliquez le POURQUOI ;
// - console propre avant le rendu : 0 erreur, 0 console.log oublié.
//
// Sur pages/recommandation.html, js/donnees.js est chargé AVANT ce fichier :
// les constantes analyseSol et besoinsCultures y sont donc utilisables.
// =========================================================

// ===== MENU =====
const entete = document.querySelector('.entete');
const boutonBurger = document.querySelector('.burger');
const menu = document.querySelector('#menu-principal');
const liensMenu = document.querySelectorAll('.menu a');
const sections = document.querySelectorAll('.etape');
const boutonRetourHaut = document.querySelector('.retour-haut');
const affichageLargeur = document.querySelector('#largeur');

const SEUIL_BOUTON = 400; // en pixels : au-delà, le bouton « retour en haut » apparaît
const LARGEUR_ORDINATEUR = 700; // même valeur que la media query du CSS


window.addEventListener('scroll', () => {

    if (window.scrollY > SEUIL_BOUTON) {
        boutonRetourHaut.classList.remove('cache');
    } else {
        boutonRetourHaut.classList.add('cache');
    }
    console.log(window.scrollY);
});



function majBoutonRetourHaut() {
    if (window.scrollY > SEUIL_BOUTON) {
        boutonRetourHaut.classList.remove('cache');
    } else {
        boutonRetourHaut.classList.add('cache');
    }

}


window.addEventListener('click', (event) => {
    if (event.target === boutonRetourHaut) {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }
});

function majMenuActif() {
    let indexSectionActive = -1;
    const seuil = entete.offsetHeight + 40;

    sections.forEach((section, index) => {
        const rect = section.getBoundingClientRect();
        if (rect.top < seuil) {
            indexSectionActive = index;
        }
    });

    liensMenu.forEach((lien, index) => {
        if (index === indexSectionActive) {
            lien.classList.add('actif');
            lien.setAttribute('aria-current', 'true');
        } else {
            lien.classList.remove('actif');
            lien.removeAttribute('aria-current');
        }
    });
}


function toggleMenu() {
    const isOpen = menu.classList.toggle('ouvert');
    boutonBurger.setAttribute('aria-expanded', isOpen);
}

boutonBurger.addEventListener('click', toggleMenu);

liensMenu.forEach((lien) => {
    lien.addEventListener('click', () => {
        menu.classList.remove('ouvert');
        boutonBurger.setAttribute('aria-expanded', 'false');
    });
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        menu.classList.remove('ouvert');
        boutonBurger.setAttribute('aria-expanded', 'false');
    }
});



function majLargeur() {
    affichageLargeur.textContent = window.innerWidth;

    if (window.innerWidth >= LARGEUR_ORDINATEUR) {
        menu.classList.remove('ouvert');
        boutonBurger.setAttribute('aria-expanded', 'false');
    }
}
window.addEventListener('resize', majLargeur);


window.addEventListener('scroll', () => {
    requestAnimationFrame(() => {
        majMenuActif();
    });
});



// ===== OUTIL DE RECOMMANDATION (pages/recommandation.html) =====
const formulaireReco = document.querySelector('#fomaulaire-recommandation');
if (formulaireReco) {
    const resultatReco = document.querySelector('#resultats-recommandation');
    const listeReco = document.querySelector('#reco-nom-parcelle')
    //récupération des éléments du formumlaire
    const champParcelle = document.querySelector('#parcelle');
    const champSurface = document.querySelector('#surface');
    const champTexture = document.querySelector('#texture');
    const champPH = document.querySelector('#ph');
    const champMO = document.querySelector('#matiere-organique');
    const champAzote = document.querySelector('#azote');
    const champPhosphore = document.querySelector('#phosphore');
    const champPotassium = document.querySelector('#potasium');

    function preRemplirSol() {
        if (typeof analyseSol === 'undefined') {
            return;
        }

        const correspondances = [
            [champParcelle, analyseSol.parcelle],
            [champSurface, analyseSol.surfaceHa],
            [champTexture, analyseSol.texture],
            [champPH, analyseSol.ph],
            [champMO, analyseSol.azote],
            [champPotassium, analyseSol.potassium],
        ];
        correspondances.forEach(([champ, valeur]) => {
            if (valeur !== null && valeur !== undefined) {
                champ.value = valeur;
            }
        })

    }
    preRemplirSol();

    //comparer les caractéristique du sol aux besoins d'une culture

    function evaluerCulture(sol, culture) {
        let score = 0;
        let totalPoints = 0;
        const observations = [];
        totalPoints += 30;
        if (sol.ph >= culture.phMin && sol.ph <= culture.phMax) {
            score += 30;
            observations.push('PH adapté');
        }
        else if (sol.ph < culture.phMin) {
            observations.push('PH trop acide pour cette culture')

        } else {
            observations.push('PH trop élévé pour cette culture');
        }
    }



}


// ===== FORMULAIRE DE CONTACT (pages/contact.html) =====
