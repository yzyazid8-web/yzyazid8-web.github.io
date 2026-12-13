// Réveille la démo, puis l'ouvre dès qu'elle répond.
const adresse = document.getElementById("ouvrir").href;
const etat = document.getElementById("etat");
const duree = document.getElementById("duree");
const debut = Date.now();

const minuteur = setInterval(() => {
  duree.textContent = `${Math.round((Date.now() - debut) / 1000)} s écoulées, une à deux minutes en tout.`;
}, 1000);

async function ouvrir(essais) {
  try {
    // la réponse n'est pas lisible depuis un autre site, mais son arrivée suffit
    await fetch(adresse, { mode: "no-cors", cache: "no-store" });
    location.replace(adresse);
  } catch {
    if (essais > 1) return setTimeout(() => ouvrir(essais - 1), 3000);
    clearInterval(minuteur);
    etat.textContent = "La démo ne répond pas pour le moment.";
    duree.textContent = "Réessayer avec le bouton, ou consulter le code.";
  }
}

ouvrir(3);
