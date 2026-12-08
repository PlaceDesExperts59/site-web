// ====== POP-UP CONFÉRENCE – à modifier ici uniquement ======
var LIEN_FORMS = "http://www.youtube.com/@PlacedesExperts";  // <-- remplacer par le lien Microsoft Forms
var TITRE = "Transmettre son entreprise familiale : réussir le passage de relais";
var DATE = "Le 4 décembre 2026 à 8h";
var SUJETS = [
  "Préparer et valoriser son entreprise",
  "Comprendre et accompagner les enjeux humains de la transmission",
  "Organiser et réussir le passage de relais"
];
var UNE_JOURNEE = 24 * 60 * 60 * 1000;  // durée sans réafficher après la croix
var ACTIF = false; // true = pop-up affiché, false = désactivé

// ===========================================================
 
(function () {
  if (!ACTIF) return; 
  // Ne rien afficher si la personne s'est déjà inscrite
  // ou a fermé le pop-up il y a moins de 24 h, ou l'a déjà vu pendant cette visite
  try {
    if (localStorage.getItem("popupYoutubeVu")) return;
    var ferme = parseInt(localStorage.getItem("popupYoutubeFerme"), 10);
    if (ferme && Date.now() - ferme < UNE_JOURNEE) return;
    if (sessionStorage.getItem("popupYoutubeVu")) return;
    sessionStorage.setItem("popupYoutubeVu", "1");
  } catch (e) {}
 
  // Polices
  var police = document.createElement("link");
  police.rel = "stylesheet";
  police.href = "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Roboto:wght@400;700&display=swap";
  document.head.appendChild(police);
 
  // Pop-up
  var popup = document.createElement("dialog");
  popup.style.cssText = "max-width:640px; width:90%; padding:40px 24px; border:2px solid #245360; border-radius:20px; text-align:center; color:#245360; font-family:'Roboto',Arial,sans-serif;";
  popup.innerHTML =
    '<form method="dialog">' +
      '<button aria-label="Fermer" style="position:absolute; top:10px; right:16px; border:none; background:none; font-size:28px; line-height:1; color:#245360; cursor:pointer;">&times;</button>' +
    '</form>' +
    '<p>REGARDEZ NOTRE CONFÉRENCE EN DIRECT</p>' +
    '<h2 style="font-family:\'Playfair Display\',Georgia,serif;">' + TITRE + '</h2>' +
    '<p><strong>' + DATE + '</strong></p>' +
    '<ul style="display:inline-block; text-align:left;">' +
      SUJETS.map(function (s) { return "<li>" + s + "</li>"; }).join("") +
    '</ul>' +
    '<p><a id="popup-inscription" href="' + LIEN_FORMS + '" target="_blank" rel="noopener" style="display:inline-block; padding:12px 36px; background:#245360; color:#fff; text-decoration:none; border-radius:4px; font-weight:bold;">NOTRE CHAINE YOUTUBE</a></p>';
 
  // Croix ou Échap : on mémorise l'heure
  popup.addEventListener("close", function () {
    try { localStorage.setItem("popupYoutubeFerme", Date.now()); } catch (e) {}
  });
 
  // Clic sur « S'inscrire » : on ne l'affiche plus jamais
  popup.querySelector("#popup-inscription").addEventListener("click", function () {
    try { localStorage.setItem("popupYoutubeVu", "1"); } catch (e) {}
  });
 
  function afficher() {
    document.body.appendChild(popup);
    popup.showModal();
  }
 
  if (document.body) afficher();
  else document.addEventListener("DOMContentLoaded", afficher);
})();