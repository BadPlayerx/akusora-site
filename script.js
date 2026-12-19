const titres = [
  "Je joue à {jeu} pour la première fois, ça tourne mal !",
  "{jeu} : je tente un défi impossible en live",
  "Petit streamer sur {jeu}, aide-moi à progresser !",
  "Je teste vos conseils sur {jeu} !",
  "Mon pire match sur {jeu} (rage garantie)",
  "Je découvre {jeu} avec vous, ne me spoilez pas !",
  "Objectif : ma première victoire sur {jeu}",
  "{jeu} en mode chill, viens discuter !",
  "Est-ce que je peux atteindre mon objectif sur {jeu} ?",
  "Vous choisissez mes décisions sur {jeu} !",
  "On progresse ensemble sur {jeu} !",
  "Road to meilleur niveau sur {jeu} !"
];

function genererTitre() {
  const jeu = document.getElementById("jeu").value.trim();
  const resultat = document.getElementById("resultat");

  if (!jeu) {
    resultat.textContent = "Écris d'abord le nom d'un jeu !";
    return;
  }

  const numero = Math.floor(Math.random() * titres.length);
  resultat.textContent = titres[numero].replaceAll("{jeu}", jeu);
}

// 2. IDÉES DE CONTENU

const idees = [
  "Fais un live où le chat choisit tes règles de jeu.",
  "Poste un TikTok de ton meilleur moment du live.",
  "Lance un live où tu réponds aux questions du chat.",
  "Fais un Short avant/après de ta progression.",
  "Organise un mini-tournoi avec ta communauté.",
  "Fais découvrir un nouveau jeu à tes viewers.",
  "Laisse le chat choisir ton prochain défi.",
  "Fais une session de jeu avec tes abonnés.",
  "Raconte une anecdote drôle pendant ton live.",
  "Fais un live avec un objectif précis à atteindre.",
  "Teste les paramètres ou astuces proposés par ton chat.",
  "Organise une soirée communautaire."
];

function genererIdee() {
  const numero = Math.floor(Math.random() * idees.length);
  document.getElementById("resultatIdee").textContent = idees[numero];
}

// 3. CLIPS

const clips = [
  "Short de 15 secondes : « {moment} », avec un gros texte d'accroche dès la première seconde.",
  "Montre « {moment} » au ralenti, puis ta réaction.",
  "Commence par le résultat de « {moment} », puis montre comment tu y es arrivé.",
  "Fais un Short POV autour de « {moment} ».",
  "Découpe « {moment} » en 3 plans courts et ajoute des sous-titres.",
  "Ajoute un zoom au moment le plus important de « {moment} ».",
  "Fais une vidéo réaction autour de « {moment} ».",
  "Transforme « {moment} » en vidéo drôle avec une musique adaptée."
];

function genererClip() {
  const moment = document.getElementById("moment").value.trim();
  const resultat = document.getElementById("resultatClip");

  if (!moment) {
    resultat.textContent = "Décris d'abord un moment de ton live !";
    return;
  }

  const numero = Math.floor(Math.random() * clips.length);
  resultat.textContent = clips[numero].replaceAll("{moment}", moment);
}

// 4. DESCRIPTION DE CHAÎNE

const descriptions = [
  "Bienvenue sur ma chaîne ! Ici, on joue à {jeu}, on rigole et on partage de bons moments. N'hésite pas à participer au chat !",
  "Passionné de {jeu}, je suis ici pour progresser et partager mes aventures avec vous. Installe-toi et profite du live !",
  "Petit streamer, grande ambition ! Rejoins-moi sur {jeu} pour des moments de fun, des défis et de la bonne humeur !",
  "Bienvenue dans la communauté ! Au programme : {jeu}, discussions, défis et beaucoup de bonne humeur !"
];

function genererDescription() {
  const jeu = document.getElementById("jeuDescription").value.trim();
  const resultat = document.getElementById("resultatDescription");

  if (!jeu) {
    resultat.textContent = "Indique ton jeu principal !";
    return;
  }

  const numero = Math.floor(Math.random() * descriptions.length);
  resultat.textContent = descriptions[numero].replaceAll("{jeu}", jeu);
}

// 5. HASHTAGS

function genererHashtags() {
  const jeu = document.getElementById("jeuHashtag").value.trim();
  const plateforme = document.getElementById("plateforme").value;
  const resultat = document.getElementById("resultatHashtag");

  if (!jeu) {
    resultat.textContent = "Indique ton jeu !";
    return;
  }

  const hashtags = [
    "#Gaming",
    "#Streamer",
    "#GamingFR",
    "#PetitStreamer",
    "#GamingCommunity",
    "#LiveGaming"
  ];

  if (plateforme === "tiktok") {
    hashtags.push("#TikTokGaming", "#PourToi");
  }

  if (plateforme === "youtube") {
    hashtags.push("#Shorts", "#YouTubeGaming");
  }

  hashtags.push("#" + jeu.replace(/[^a-zA-Z0-9]/g, ""));

  resultat.textContent = hashtags.join(" ");
}

// 6. PLANNING

function genererPlanning() {
  const jours = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi", "Dimanche"];
  const horaires = ["18h00 - 20h00", "19h00 - 21h00", "20h00 - 22h00", "14h00 - 17h00", "21h00 - 23h00"];

  const planning = jours.map((jour, index) => {
    if (index === 2 || index === 6) {
      return `${jour} : Repos ou création de contenu`;
    }

    const horaire = horaires[Math.floor(Math.random() * horaires.length)];
    return `${jour} : ${horaire}`;
  });

  document.getElementById("resultatPlanning").textContent = planning.join("\n");
}

// 7. DÉFIS

const defis = [
  "Le chat choisit ton prochain personnage.",
  "Tu dois gagner une partie sans utiliser ton équipement habituel.",
  "Le chat choisit ton prochain objectif.",
  "Tu dois commenter tes actions comme un journaliste sportif.",
  "Tu dois essayer une nouvelle stratégie.",
  "Chaque victoire débloque un nouveau défi.",
  "Le chat choisit ton prochain jeu.",
  "Tu dois expliquer tes décisions pendant une partie.",
  "Tu dois jouer une partie avec un objectif inhabituel.",
  "Organise un défi communautaire avec tes viewers."
];

function genererDefi() {
  const numero = Math.floor(Math.random() * defis.length);
  document.getElementById("resultatDefi").textContent = defis[numero];
}

// 8. CONSEILS DE PROGRESSION

const conseils = {
  debutant: [
    "Travaille une présentation claire de ta chaîne.",
    "Essaie de garder des horaires de live réguliers.",
    "Parle pendant tes parties, même lorsque le chat est calme.",
    "Présente-toi aux autres communautés de ton jeu.",
    "Crée des clips courts pour faire découvrir ta chaîne."
  ],
  intermediaire: [
    "Analyse les moments où tes viewers interagissent le plus.",
    "Teste différents horaires de streaming.",
    "Améliore la qualité audio de ton stream.",
    "Crée des rendez-vous réguliers avec ta communauté.",
    "Travaille tes accroches sur TikTok et YouTube."
  ],
  avance: [
    "Développe des collaborations avec d'autres créateurs.",
    "Construis une identité visuelle reconnaissable.",
    "Analyse tes statistiques de fidélisation.",
    "Crée des événements communautaires originaux.",
    "Développe une stratégie de contenu multiplateforme."
  ]
};

function genererConseil() {
  const niveau = document.getElementById("niveau").value;
  const liste = conseils[niveau];
  const numero = Math.floor(Math.random() * liste.length);
  document.getElementById("resultatConseil").textContent = liste[numero];
}

// RELIER LES BOUTONS AUX FONCTIONS

document.getElementById("bouton").addEventListener("click", genererTitre);
document.getElementById("boutonIdee").addEventListener("click", genererIdee);
document.getElementById("boutonClip").addEventListener("click", genererClip);
document.getElementById("boutonDescription").addEventListener("click", genererDescription);
document.getElementById("boutonHashtag").addEventListener("click", genererHashtags);
document.getElementById("boutonPlanning").addEventListener("click", genererPlanning);
document.getElementById("boutonDefi").addEventListener("click", genererDefi);
document.getElementById("boutonConseil").addEventListener("click", genererConseil);