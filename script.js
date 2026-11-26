// ==========================================
// 1. CONTENUS DU JEU
// ==========================================

// ==========================================
// 1. CONTENUS DU JEU
// ==========================================

const contenus = [

    {
        id: "Q01",
        type: "image",
        fichier: "images/image2.jpg",
        reponse: "humain",
        explication: "Hidden Lake, Montana, USA"
    },

    {
        id: "Q02",
        type: "image",
        fichier: "images/image1.jpg",
        reponse: "ia",
        explication: "Générée par CHAT"
    },

    {
        id: "Q03",
        type: "video",
        fichier: "videos/video6.mp4",
        reponse: "humain",
        explication: "https://www.reddit.com/r/isthisAI/comments/1uuzm5z/is_this_footage_supposedly_from_a_russian/"
    },

    {
        id: "Q04",
        type: "video",
        fichier: "videos/video1.mp4",
        reponse: "humain",
        explication: "molchanova.mua sur insta"
    },

    {
        id: "Q05",
        type: "video",
        fichier: "videos/video7.mp4",
        reponse: "ia",
        explication: "YouTube: La propagande dopée à l’IA | ARTE"
    },


    {
        id: "Q06",
        type: "video",
        fichier: "videos/video2.mp4",
        reponse: "ia",
        explication: "Sur insta: Zuri_ladiva"
    },


    {
        id: "Q07",
        type: "image",
        fichier: "images/image4.jpg",
        reponse: "ia",
        explication: "Chat me l'a généré"
    },

    {
        id: "Q08",
        type: "video",
        fichier: "videos/video9.mp4",
        reponse: "humain",
        explication: "https://www.youtube.com/shorts/WdeYi_EBdr0"
    },

    {
        id: "Q09",
        type: "image",
        fichier: "images/image5.png",
        reponse: "humain",
        explication: "https://www.instagram.com/p/Df5-nrTg4f3/?jplx=MmV1M3Q3N3lhNw%3D%3D"
    },

    {
        id: "Q10",
        type: "image",
        fichier: "images/image6.png",
        reponse: "humain",
        explication: "https://eu-images.contentstack.com/v3/assets/bltea7aee2fca050a19/bltb205ce255836ee1a/675c0c0fb0c585262c99c23f/Featured_20Image_4.jpg?width=1280&auto=webp&quality=80&disable=upscale"
    },



    {
        id: "Q11",
        type: "video",
        fichier: "videos/video11.mp4",
        reponse: "humain",
        explication: "Interview de Sam Altman"
    },

    {
        id: "Q12",
        type: "video",
        fichier: "videos/video3.mp4",
        reponse: "ia",
        explication: "Sur insta: naina_avtr"
    },

    {
        id: "Q13",
        type: "video",
        fichier: "videos/video4.mp4",
        reponse: "ia",
        explication: "Sur insta: gensstudio.ia"
    },

    {
        id: "Q14",
        type: "video",
        fichier: "videos/video5.mp4",
        reponse: "ia",
        explication: "Sur insta: zenloop9"
    },


    {
        id: "Q15",
        type: "image",
        fichier: "images/image8.png",
        reponse: "humain",
        explication: "Igor Chaika"
    },

    {
        id: "Q16",
        type: "image",
        fichier: "images/image7.png",
        reponse: "ia",
        explication: "https://static.cnews.fr//sites/default/files/styles/image_750_422/public/1-taille1200_67ed241e68607.jpg"
    },

    {
        id: "Q17",
        type: "video",
        fichier: "videos/video8.mp4",
        reponse: "ia",
        explication: "YouTube: La propagande dopée à l’IA | ARTE"
    },

    {
        id: "Q18",
        type: "video",
        fichier: "videos/video10.mp4",
        reponse: "humain",
        explication: "YouTube: Boris Johnson... loves ChatGPT"
    },



    {
        id: "Q19",
        type: "audio",
        fichier: "sons/son1.mpeg",
        reponse: "humain",
        explication: "Générée avec Suno"
    },

    {
        id: "Q20",
        type: "image",
        fichier: "images/image9.jpg",
        reponse: "humain",
        explication: "https://ch.pinterest.com/pin/848928598556172782/feedback/?invite_code=10c0a1c18cca40f5a1a54c8742f5acc3&sender_id=848928735917949502"
    },

    {
        id: "Q21",
        type: "image",
        fichier: "images/image10.jpg",
        reponse: "ia",
        explication: "https://ch.pinterest.com/pin/848928598556231402/feedback/?invite_code=26bce10188da4138a9e64189b7369589&sender_id=848928735917949502"
    }
];


// ==========================================
// 2. ÉLÉMENTS HTML
// ==========================================

const jeu = document.getElementById("jeu");
const carte = document.getElementById("carte");
const zoneMedia = document.getElementById("zone-media");

const progression = document.getElementById("progression");

const boutonHumain = document.getElementById("bouton-humain");
const boutonIA = document.getElementById("bouton-ia");

const ecranResultats = document.getElementById("resultats");
const score = document.getElementById("score");
const listeResultats = document.getElementById("liste-resultats");

const boutonRejouer = document.getElementById("bouton-rejouer");

// Éléments de la page d'accueil

const accueil = document.getElementById("accueil");

const formulaireAccueil = document.getElementById("formulaire-accueil");

const champPseudo = document.getElementById("pseudo");

const affichagePseudo = document.getElementById("pseudo-resultat");


// Informations sur la partie

let pseudoJoueur = "";

let identifiantPartie = "";


// ==========================================
// 3. VARIABLES DU JEU
// ==========================================

let cartes = [];
let index = 0;
let reponses = [];

let verrouille = false;


// ==========================================
// 4. CONNEXION À GOOGLE SHEETS (CLASSEMENT)
// ==========================================

// URL de déploiement Apps Script (elle finit par /exec)
const URL_SHEET = "https://script.google.com/macros/s/AKfycby_ojJpGOlz2VM7w2OnHJOoUXPADPJ3mJ_59D3JT4xoUFHNf01s-yGrUKyaZnVVKCY4fg/exec";

// Temps maximum d'attente (en millisecondes) pour l'envoi + la lecture
const DELAI_MAX = 5000;


// Fait échouer une promesse si elle dépasse le délai donné

function avecDelai(promesse, ms) {

    return Promise.race([

        promesse,

        new Promise(function (_, rejeter) {

            setTimeout(function () {
                rejeter(new Error("Délai dépassé"));
            }, ms);

        })

    ]);

}


// Envoie les résultats d'une partie au Google Sheet

function envoyerResultats(donnees) {

    return fetch(URL_SHEET, {

        method: "POST",

        // text/plain évite un blocage CORS avec Apps Script
        headers: { "Content-Type": "text/plain;charset=utf-8" },

        body: JSON.stringify(donnees)

    });

}


// Lit le classement (top 20 des parties) depuis le Google Sheet

function chargerClassement() {

    return fetch(URL_SHEET + "?t=" + Date.now()).then(function (reponse) {

        return reponse.json();

    });

}


// Affiche le classement dans l'écran des résultats

function afficherClassement(lignes) {

    const liste = document.getElementById("liste-classement");

    liste.innerHTML = "";

    lignes.forEach(function (ligne, rang) {

        const item = document.createElement("li");

        // Met en évidence la partie du joueur actuel (par identifiant unique)

        if (ligne.idPartie === identifiantPartie) {
            item.classList.add("moi");
        }

        const nom = document.createElement("span");
        nom.className = "nom";
        nom.textContent = (rang + 1) + ". " + ligne.pseudo;

        const points = document.createElement("span");
        points.className = "points";
        points.textContent =
            ligne.score + " / " + ligne.total +
            " (" + ligne.pourcentage + " %)";

        item.appendChild(nom);
        item.appendChild(points);

        liste.appendChild(item);

    });

}

// ==========================================
// 5. CRÉER UNE IMAGE, VIDÉO OU UN SON
// ==========================================

function creerMedia(contenu) {

    let media;

    // IMAGE

    if (contenu.type === "image") {

        media = document.createElement("img");

        media.alt = "Image à identifier";
        media.draggable = false;

    }

    // VIDÉO

    else if (contenu.type === "video") {

        media = document.createElement("video");

        media.controls = true;
        media.preload = "metadata";
        media.playsInline = true;

    }

    // SON

    else if (contenu.type === "audio") {

        media = document.createElement("audio");

        media.controls = true;
        media.preload = "metadata";

    }

    else {
        throw new Error("Type de contenu inconnu");
    }

    // Afficher un message si le fichier est introuvable

    media.addEventListener("error", function () {

        const message = document.createElement("p");

        message.className = "erreur";
        message.textContent = "Fichier introuvable : " + contenu.fichier;

        media.replaceWith(message);

    });

    // Chemin du fichier

    media.src = contenu.fichier;

    // Présentation particulière pour les sons

    if (contenu.type === "audio") {

        const bloc = document.createElement("div");
        bloc.className = "bloc-son";

        const icone = document.createElement("div");
        icone.className = "icone-son";
        icone.textContent = "🎧";

        bloc.appendChild(icone);
        bloc.appendChild(media);

        return bloc;
    }

    return media;
}


// ==========================================
// 6. AFFICHER UNE CARTE
// ==========================================

function afficherCarte() {

    // Vérifier si la partie est terminée

    if (index >= cartes.length) {

        afficherResultats();
        return;

    }

    // Récupérer le contenu actuel

    const contenu = cartes[index];

    // Afficher la progression

    progression.textContent = (index + 1) + " / " + cartes.length;

    // Effacer le contenu précédent

    zoneMedia.innerHTML = "";

    // Créer le nouveau média

    const media = creerMedia(contenu);

    // Afficher le média

    zoneMedia.appendChild(media);

}


// ==========================================
// 7. ENREGISTRER UNE RÉPONSE
// ==========================================

function choisir(reponseJoueur) {

    // Empêcher les doubles clics

    if (verrouille) {
        return;
    }

    verrouille = true;

    // Enregistrer la réponse

    reponses.push({

        contenu: cartes[index],
        choix: reponseJoueur

    });

    // Animation vers la gauche ou la droite

    carte.classList.remove("en-glissement");
    carte.classList.add("sortie");

    if (reponseJoueur === "humain") {

        carte.style.transform = "translateX(-600px) rotate(-20deg)";

    } else {

        carte.style.transform = "translateX(600px) rotate(20deg)";

    }

    // Attendre la fin de l'animation

    setTimeout(function () {

        index++;

        // Réinitialiser la position de la carte

        carte.classList.add("sans-transition");

        carte.classList.remove("sortie");
        carte.style.transform = "";

        // Afficher la carte suivante

        afficherCarte();

        verrouille = false;

        requestAnimationFrame(function () {
            carte.classList.remove("sans-transition");
        });

    }, 250);

}


// ==========================================
// 8. BOUTONS HUMAIN / IA
// ==========================================

boutonHumain.addEventListener("click", function () {

    choisir("humain");

});

boutonIA.addEventListener("click", function () {

    choisir("ia");

});


// ==========================================
// 9. SWIPE AVEC SOURIS OU DOIGT
// ==========================================

let debutX = 0;
let glissement = false;


// Début du glissement

carte.addEventListener("pointerdown", function (event) {

    if (verrouille) {
        return;
    }

    // Ne pas bloquer les contrôles des vidéos,
    // des sons ou des boutons

    if (event.target.closest("button, video, audio")) {
        return;
    }

    if (event.pointerType === "mouse" && event.button !== 0) {
        return;
    }

    glissement = true;

    debutX = event.clientX;

    carte.classList.add("en-glissement");

    carte.setPointerCapture(event.pointerId);

});


// Pendant le glissement

carte.addEventListener("pointermove", function (event) {

    if (!glissement || verrouille) {
        return;
    }

    const distance = event.clientX - debutX;

    // Déplacement de la carte

    carte.style.transform =
        "translateX(" + distance + "px) rotate(" + distance / 25 + "deg)";

});


// Fin du glissement

carte.addEventListener("pointerup", function (event) {

    if (!glissement) {
        return;
    }

    glissement = false;

    const distance = event.clientX - debutX;

    // Distance minimale pour valider un swipe

    if (distance < -90) {

        choisir("humain");

    }

    else if (distance > 90) {

        choisir("ia");

    }

    else {

        // Si le geste est trop petit,
        // la carte revient au centre

        carte.classList.remove("en-glissement");
        carte.style.transform = "";

    }

});


// Annuler le glissement si nécessaire

carte.addEventListener("pointercancel", function () {

    glissement = false;

    carte.classList.remove("en-glissement");
    carte.style.transform = "";

});


// ==========================================
// 10. AFFICHER LES RÉSULTATS
// ==========================================

function afficherResultats() {

    // Cacher le jeu

    jeu.classList.add("cache");

    // Afficher les résultats

    ecranResultats.classList.remove("cache");

    // Calculer le score

    let bonnesReponses = 0;

    reponses.forEach(function (reponse) {

        if (reponse.choix === reponse.contenu.reponse) {

            bonnesReponses++;

        }

    });

    const pourcentage = Math.round(
        (bonnesReponses / reponses.length) * 100
    );

    score.textContent =
        bonnesReponses + " / " + reponses.length +
        " bonnes réponses (" + pourcentage + " %)";


    // ==========================================
    // PRÉPARER LES DONNÉES POUR GOOGLE SHEETS
    // ==========================================

    // Afficher le pseudo dans les résultats

    affichagePseudo.textContent = "Joueur : " + pseudoJoueur;


    // Préparer les informations de la partie

    const donneesPartie = {

        idPartie: identifiantPartie,

        pseudo: pseudoJoueur,

        date: new Date().toISOString(),

        score: bonnesReponses,

        totalQuestions: reponses.length,

        pourcentage: pourcentage,

        // Réponses à chaque question

        reponses: reponses.map(function (reponse, numero) {

            return {

                question: reponse.contenu.id,

                numero: numero + 1,

                fichier: reponse.contenu.fichier,

                choixJoueur: reponse.choix,

                bonneReponse: reponse.contenu.reponse,

                correct: reponse.choix === reponse.contenu.reponse

            };

        })

    };


    // Pour vérifier les données dans la console

    console.log("Résultats de la partie :", donneesPartie);


// Envoyer la partie au Google Sheet puis charger le classement.
    // Un écran de chargement est affiché pendant au maximum 5 secondes.

    const chargement = document.getElementById("chargement");

    document.getElementById("classement").classList.remove("cache");
    chargement.classList.remove("cache");

    avecDelai(
        envoyerResultats(donneesPartie).then(chargerClassement),
        DELAI_MAX
    )
        .then(afficherClassement)
        .catch(function (erreur) {

            console.error("Classement indisponible :", erreur);

            document.getElementById("classement").classList.add("cache");

        })
        .finally(function () {

            chargement.classList.add("cache");

        });


    // Vider les anciens résultats

    listeResultats.innerHTML = "";


    // Afficher chaque réponse

    reponses.forEach(function (reponse, numero) {

        const contenu = reponse.contenu;

        const correct = reponse.choix === contenu.reponse;

        // Créer une carte de résultat

        const resultat = document.createElement("div");

        resultat.className =
            "resultat " + (correct ? "correct" : "incorrect");


        // Numéro et résultat

        const titre = document.createElement("h3");

        titre.textContent =
            (correct ? "✅ " : "❌ ") +
            "Contenu " + (numero + 1);

        resultat.appendChild(titre);


        // Réafficher l'image, la vidéo ou le son

        const miniature = document.createElement("div");

        miniature.className = "mini-media";

        miniature.appendChild(creerMedia(contenu));

        resultat.appendChild(miniature);


        // Réponse du joueur

        const choix = document.createElement("p");

        choix.textContent =
            "Votre réponse : " + reponse.choix.toUpperCase();

        resultat.appendChild(choix);


        // Bonne réponse

        const bonneReponse = document.createElement("p");

        bonneReponse.textContent =
            "Bonne réponse : " + contenu.reponse.toUpperCase();

        resultat.appendChild(bonneReponse);


        // Explication

        const explication = document.createElement("p");

        explication.textContent = contenu.explication || "";

        resultat.appendChild(explication);


        // Ajouter le résultat à la liste

        listeResultats.appendChild(resultat);

    });

}


// ==========================================
// 11. COMMENCER UNE NOUVELLE PARTIE
// ==========================================

function nouvellePartie() {

    // Utiliser les contenus dans un ordre fixe

    cartes = [...contenus];

    // Réinitialiser les variables

    index = 0;
    reponses = [];
    verrouille = false;
    glissement = false;

    // Afficher le jeu

    ecranResultats.classList.add("cache");
    jeu.classList.remove("cache");

    // Réinitialiser la carte

    carte.classList.add("sans-transition");
    carte.classList.remove("sortie", "en-glissement");
    carte.style.transform = "";

    // Afficher la première carte

    afficherCarte();

    requestAnimationFrame(function () {
        carte.classList.remove("sans-transition");
    });

}

// ==========================================
// 12. PAGE D'ACCUEIL
// ==========================================

// Lorsque le joueur entre son pseudo
// et clique sur COMMENCER

formulaireAccueil.addEventListener("submit", function (event) {

    // Empêcher le rechargement de la page

    event.preventDefault();


    // Récupérer le pseudo

    pseudoJoueur = champPseudo.value.trim();


    // Vérifier que le pseudo n'est pas vide

    if (pseudoJoueur === "") {

        alert("Veuillez entrer un pseudo pour commencer.");

        return;

    }


    // Créer un identifiant unique pour cette partie

    identifiantPartie = crypto.randomUUID();


    // Masquer la page d'accueil

    accueil.classList.add("cache");


    // Lancer le jeu

    nouvellePartie();

});


// ==========================================
// 13. BOUTON REJOUER
// ==========================================

boutonRejouer.addEventListener("click", function () {

    // Masquer les résultats

    ecranResultats.classList.add("cache");


    // Masquer le jeu

    jeu.classList.add("cache");


    // Réafficher l'accueil

    accueil.classList.remove("cache");


    // Effacer l'ancien pseudo

    champPseudo.value = "";


    // Placer le curseur dans le champ du pseudo

    champPseudo.focus();

});


// ==========================================
// 14. AFFICHAGE INITIAL
// ==========================================

// Au chargement du site,
// afficher uniquement la page d'accueil

accueil.classList.remove("cache");

jeu.classList.add("cache");

ecranResultats.classList.add("cache");