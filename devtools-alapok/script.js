console.log("A script.js fájl betöltődött." );

const testButton = document.querySelector("#rosszButton");
const messageText = document.querySelector("#messageText");
const mainTitle = document.querySelector("#mainTitle");

testButton.addEventListener("click", function () {
    console.log("A gombra kattintottál.");

    messageText.textContent = "A gomb működik, a JavaScript lefutott.";
    mainTitle.style.color = "#16a34a";
});