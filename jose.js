const nameElement = document.getElementById("name");
const messageElement = document.getElementById("message");

const btnEcole = document.getElementById("btnEcole");
const btnChambre = document.getElementById("btnChambre");

// Первая кнопка — l'ecole (зелёный текст)
btnEcole.addEventListener("click", function () {
  nameElement.textContent = "jose (sweet angel)";
  messageElement.textContent =
    "Estás a salvo. Estás junto a un ángel. " +
    "(¿Pero qué se esconde detrás de la máscara? Presiona el segundo botón para descubrirlo.)";

  messageElement.style.color = "green";
});

// Вторая кнопка — olena chambre (красный текст)
btnChambre.addEventListener("click", function () {
  nameElement.textContent = "josex (satanas)";
  messageElement.textContent =
    "Has perdido. Estás atrapado/a en la trampa del mismísimo diablo";

  messageElement.style.color = "red";
});
