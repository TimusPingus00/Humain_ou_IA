// ==========================================
// 1. CONTENUS DU JEU
// ==========================================

const contenus = [

    {
        type: "image",
        fichier: "images/image2.jpg",
        reponse: "humain",
        explication: "Cette photo a été prise par un humain."
    },

    {
        type: "image",
        fichier: "images/image1.jpg",
        reponse: "ia",
        explication: "Cette image a été générée par une IA."
    },

    {
        type: "video",
        fichier: "videos/video1.mp4",
        reponse: "humain",
        explication: "Cette vidéo a été réalisée par un humain."
    },

    {
        type: "video",
        fichier: "videos/video2.mp4",
        reponse: "ia",
        explication: "Cette vidéo a été générée par une IA."
    },

    {
        type: "image",
        fichier: "images/image3.jpg",
        reponse: "ia",
        explication: "Cet enregistrement est d'origine humaine."
    },

    {
        type: "image",
        fichier: "images/image4.jpg",
        reponse: "ia",
        explication: "Ce son a été généré par une IA."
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


// ==========================================
// 3. VARIABLES DU JEU
// ==========================================

let cartes = [];
let index = 0;
let reponses = [];

let verrouille = false;


// ==========================================
// 4. MÉLANGER LES CARTES
// ==========================================

function melanger(tableau) {

    const copie = [...tableau];

    for (let i = copie.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [copie[i], copie[j]] = [copie[j], copie[i]];

    }

    return copie;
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

    // Mélanger les contenus

    cartes = melanger(contenus);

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
// 12. BOUTON REJOUER
// ==========================================

boutonRejouer.addEventListener("click", nouvellePartie);


// ==========================================
// 13. LANCER LE JEU
// ==========================================

nouvellePartie();