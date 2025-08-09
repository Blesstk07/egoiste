document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("theory-form");
  const list = document.getElementById("theories-list");

  let theories = JSON.parse(localStorage.getItem("theories")) || [];

  function afficherTheories() {
    list.innerHTML = "";
    theories.forEach(t => {
      const div = document.createElement("div");
      div.className = "theory";
      div.innerHTML = `<p>${t}</p>`;
      list.appendChild(div);
    });
  }

  form.addEventListener("submit", e => {
    e.preventDefault();
    const text = document.getElementById("theory-text").value.trim();
    if (text) {
      theories.unshift(text);
      localStorage.setItem("theories", JSON.stringify(theories));
      afficherTheories();
      form.reset();
    }
  });

  afficherTheories();
});
