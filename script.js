let count = 0;

const btn = document.getElementById("btn");
const resetBtn = document.getElementById("reset"); // bouton reset
const output = document.getElementById("output");

// Quand on clique sur "Clique-moi"
btn.addEventListener("click", () => {
  count++;
  output.textContent = `Bravo ! Tu as cliqué ${count} fois 🎉`;
});

// Quand on clique sur "Réinitialiser"
resetBtn.addEventListener("click", () => {
  count = 0; // on remet à 0
  output.textContent = ""; // on efface le texte
});
