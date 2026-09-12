const projets = [
  {
    titre: "",
    description: "",
    lien: "#"
  },
  {
    titre: "Formulaire d'emprunt pour une bibliotheque",
    description: "C'est un projet concu à l'école, qui regroupe l'utilisation du JavaScript, du CSS, et du HTML. IL etait question pour moi de travailler sur le JavaScript",
    lien: "https://github.com/julieMbessien/Emprunt-Biblio.git"
  },
  {
    titre: "Système bancaire",
    description: "Application de gestion de comptes bancaires en C# comportant les principes SOLID",
    lien: "https://github.com/julieMbessien/ApplictionBanqueEnLigne.git"
  }
];

const container = document.getElementById("projects-container");

projets.forEach(projet => {
  const card = document.createElement("div");
  card.className = "project-card";
  card.innerHTML = `
    <h3>${projet.titre}</h3>
    <p>${projet.description}</p>
    <a href="${projet.lien}" target="_blank">Voir le projet</a>
  `;
  container.appendChild(card);
});
