document.addEventListener("DOMContentLoaded", () => {
  fetch("data/personnages.json")
    .then(res => res.json())
    .then(data => afficherPersonnages(data));
});

function afficherPersonnages(personnages) {
  const container = document.getElementById("personnages-container");

  personnages.forEach(p => {
    const card = document.createElement("div");
    card.className = "perso-card";

    card.innerHTML = `
      <img src="${p.image}" alt="${p.nom}">
      <h3>${p.nom}</h3>
      <p><strong>Poste :</strong> ${p.poste}</p>
      <p>${p.description}</p>
      <div class="stats">
        ${Object.entries(p.stats).map(([key, val]) => `
          <div class="stat">
            <span>${key}</span>
            <div class="bar"><div style="width:${val}%;"></div></div>
          </div>
        `).join("")}
      </div>
    `;

    container.appendChild(card);
  });
}
