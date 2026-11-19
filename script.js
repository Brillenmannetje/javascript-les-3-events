/*
    JAVASCRIPT - LES 3: EVENTS
    Escape uit Aventus

    Een event is iets dat op de website gebeurt, bijvoorbeeld klikken of typen.
    Een event listener wacht tot dat gebeurt en voert dan een functie uit.
*/

/*
    STAP 1 - SPELERGEGEVENS UIT LES 2

    Variabelen zijn een soort doosjes die een waarde kunnen onthouden.
    We gebruiken 'let' omdat de inhoud later mag veranderen.
*/
let playername = "";      // De naam van de speler is tekst.
let personage = "";       // Het gekozen personage is ook tekst.
let score = 0;            // De score is een getal.
let levens = 3;           // Het aantal levens is ook een getal.
let heeftSleutel = false; // Boolean: false = geen sleutel, true = wel een sleutel.

console.log("JavaScript is geladen!");

/*
    STAP 2 - SPELERGEGEVENS OP DE PAGINA ZETTEN

    querySelector zoekt een HTML-element met het id 'spelerinfo'.
    textContent vervangt de tekst in dat HTML-element.
*/
function toonSpelergegevens() {
    document.querySelector("#spelerinfo").textContent =
        "Naam: " + playername +
        " | Personage: " + personage +
        " | Score: " + score +
        " | Levens: " + levens;
}

/*
    STAP 3 - REAGEREN ALS IEMAND EEN NAAM TYPT

    Het 'input'-event gebeurt tijdens het typen.
    De browser geeft ons een event-object met informatie.
    event.target = het invoerveld waarin getypt wordt.
    event.target.value = wat er op dat moment in staat.
*/
function toonNaamTijdensTypen(event) {
    let getypteNaam = event.target.value;

    console.log("input-event, naam:", getypteNaam);

    document.querySelector("#naamPreview").textContent =
        getypteNaam === "" ? "Typ je naam..." : "Je typt: " + getypteNaam;
}

/*
    STAP 4 - HET FORMULIER VERWERKEN

    'submit' betekent dat het formulier wordt verzonden.
    preventDefault() voorkomt dat de pagina opnieuw wordt geladen.
    .value leest wat de speler heeft ingevuld.
*/
function startGame(event) {
    event.preventDefault();

    playername = document.querySelector("#playername").value;
    personage = document.querySelector("#personage").value;

    // Een invoerveld levert tekst. Number() maakt er een echt getal van.
    score = Number(document.querySelector("#score").value);
    levens = Number(document.querySelector("#levens").value);

    // Bij iedere nieuwe start beginnen we weer zonder sleutel.
    heeftSleutel = false;

    console.log("Event:", event.type); // Hier zie je 'submit'.
    console.log("Speler:", playername);
    console.log("Score:", score);
    console.log("Levens:", levens);

    toonSpelergegevens();

    document.querySelector("#verhaal").textContent =
        "Welkom " + playername + "! Je staat in een donker klaslokaal.";

    // De knoppen mogen pas na het starten worden gebruikt.
    document.querySelector("#scoreKnop").disabled = false;
    document.querySelector("#levenKnop").disabled = false;
    document.querySelector("#kijkKnop").disabled = false;
    document.querySelector("#pakKnop").disabled = false;
    document.querySelector("#deurKnop").disabled = false;
}

/*
    STAP 5 - BESTAANDE KNOPPEN UIT LES 2

    Deze functies veranderen een variabele en daarna de tekst op het scherm.
*/
function verhoogScore() {
    score = score + 10;
    console.log("Nieuwe score:", score);
    toonSpelergegevens();
}

function verliesLeven() {
    if (levens > 0) {
        levens = levens - 1;
    }
    console.log("Resterende levens:", levens);
    toonSpelergegevens();
}

/*
    STAP 6 - NIEUWE CLICK-EVENTS UIT LES 3

    Het event bepaalt WANNEER we reageren (bij een klik).
    De functie bepaalt WAT er gebeurt.
*/
function kijkRond(event) {
    console.log("Event:", event.type); // Hier zie je 'click'.

    if (heeftSleutel) {
        document.querySelector("#verhaal").textContent =
            "Je kijkt rond. De sleutel ligt niet meer op de grond.";
    } else {
        document.querySelector("#verhaal").textContent =
            "Je kijkt rond en ziet een sleutel op de grond.";
    }
}

function pakSleutel() {
    // Met 'if' controleren we of de speler de sleutel al heeft.
    if (heeftSleutel === false) {
        heeftSleutel = true;
        score = score + 10;

        document.querySelector("#verhaal").textContent =
            "Je pakt de sleutel en krijgt 10 punten!";
        toonSpelergegevens();
    } else {
        document.querySelector("#verhaal").textContent =
            "Je hebt de sleutel al. Je krijgt niet opnieuw punten.";
    }

    console.log("Heeft sleutel:", heeftSleutel);
}

function openDeur() {
    if (heeftSleutel === true) {
        document.querySelector("#verhaal").textContent =
            "Je gebruikt de sleutel. De deur gaat open! Je bent in de gang.";
    } else {
        document.querySelector("#verhaal").textContent =
            "De deur zit op slot. Zoek eerst de sleutel!";
    }

    console.log("Speler probeert de deur te openen.");
}

/*
    STAP 7 - EVENT LISTENERS KOPPELEN AAN HTML

    'querySelector' zoekt een knop of invoerveld op basis van zijn id.
    'addEventListener' wacht op een event (click, input of submit).
    De functienaam ZONDER () geeft aan welke functie dan moet starten.

    We plaatsen de listeners maar één keer, BUITEN de functies.
    Anders kan één klik onbedoeld meerdere keren iets uitvoeren.
*/
document.querySelector("#playername")
    .addEventListener("input", toonNaamTijdensTypen);

document.querySelector("#spelerFormulier")
    .addEventListener("submit", startGame);

document.querySelector("#scoreKnop")
    .addEventListener("click", verhoogScore);

document.querySelector("#levenKnop")
    .addEventListener("click", verliesLeven);

document.querySelector("#kijkKnop")
    .addEventListener("click", kijkRond);

document.querySelector("#pakKnop")
    .addEventListener("click", pakSleutel);

document.querySelector("#deurKnop")
    .addEventListener("click", openDeur);
