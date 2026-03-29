const heroName = prompt("Quel est le nom de votre héros ?");
const birthYear = Number(prompt("Quelle est son année de naissance ?"));

const age = new Date().getFullYear() - birthYear;
const power = age * 50 + 100;

document.getElementById("affichage-nom").textContent = heroName;
document.getElementById("affichage-age").textContent = age;
document.getElementById("affichage-puissance").textContent = power;
