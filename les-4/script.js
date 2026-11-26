/*
    JAVASCRIPT - LES 4: KEUZES EN GAME-LOGICA
    Escape uit Aventus

    Les 3: een event bepaalt WANNEER een functie wordt uitgevoerd.
    Les 4: een voorwaarde bepaalt WELKE actie daarna mag gebeuren.

    Lees de genummerde stappen van boven naar beneden.
    Open ook de browserconsole: iedere gekozen route krijgt een bericht.
*/

/* STAP 1 - ONTHOUD DE TOESTAND VAN HET SPEL

    Deze vijf variabelen herken je uit les 3.
    'levens' heet op de pagina energie; het blijft dezelfde variabele.
    Een boolean kan maar twee waarden hebben: true of false.
*/
let playername = "";
let personage = "";
let score = 0;
let levens = 6;
let heeftSleutel = false;

// Nieuwe gegevens voor de kamers, de aanwijzingen en de voorwerpen.
let kamer = "klaslokaal";
let gestart = false;
let gameOver = false;
let gewonnen = false;
let klasDoorzocht = false;
let gangDoorzocht = false;
let techniekDoorzocht = false;
let aanwijzingEen = false;
let aanwijzingTwee = false;
let codeDeurOpen = false;
let heeftBatterij = false;
let heeftKabel = false;
let heeftNoodvoeding = false;

/* STAP 2 - LAAT DE ACTUELE GEGEVENS ZIEN

    Eerst veranderen we een variabele. Daarna werken we het scherm bij.
    textContent plaatst gewone tekst in een HTML-element.
    Daardoor wordt een ingevoerde spelersnaam nooit als HTML uitgevoerd.
*/
function toonSpelergegevens() {
    document.querySelector("#spelerinfo").textContent =
        "Naam: " + playername +
        " | Personage: " + personage +
        " | Score: " + score +
        " | Energie: " + levens;

    document.querySelector("#kamerNaam").textContent = kamer;

    // [] maakt een lege lijst (array). push() voegt één tekst aan die lijst toe.
    // join(", ") maakt straks één leesbare tekst, met komma's tussen de items.
    let voorwerpen = [];
    if (heeftSleutel === true) {
        voorwerpen.push("sleutel");
    }

    // Na combineren tonen we de noodvoeding in plaats van losse onderdelen.
    if (heeftNoodvoeding === true) {
        voorwerpen.push("noodvoeding (batterij + kabel)");
    } else {
        if (heeftBatterij === true) {
            voorwerpen.push("batterij");
        }
        if (heeftKabel === true) {
            voorwerpen.push("kabel");
        }
    }

    if (voorwerpen.length === 0) {
        document.querySelector("#inventaris").textContent = "Je hebt nog geen voorwerpen.";
    } else {
        document.querySelector("#inventaris").textContent = voorwerpen.join(", ");
    }

    if (personage === "Hacker") {
        document.querySelector("#skillInfo").textContent =
            "Hacker: een verkeerde code kost 1 energie in plaats van 2.";
    } else if (personage === "Detective") {
        document.querySelector("#skillInfo").textContent =
            "Detective: je vindt beide code-aanwijzingen al in het klaslokaal.";
    } else if (personage === "Docent") {
        document.querySelector("#skillInfo").textContent =
            "Docent: je krijgt bij het starten 2 extra energie.";
    } else {
        document.querySelector("#skillInfo").textContent = "Kies eerst je personage.";
    }

    // || betekent OF: niet gestart OF afgelopen maakt de bediening onbruikbaar.
    document.querySelector("#spelBediening").disabled = !gestart || gameOver;
    document.querySelector("#codePaneel").hidden = !gestart || kamer !== "gang";
}

// Iedere spelactie gebruikt deze functie om het gevolg te laten zien.
function toonResultaat(tekst) {
    document.querySelector("#resultaat").textContent = tekst;
    toonSpelergegevens();
}

function toonKamer() {
    if (kamer === "klaslokaal") {
        document.querySelector("#verhaal").textContent =
            "Je staat in een donker klaslokaal. Er is een bureau en een afgesloten deur naar de gang.";
    } else if (kamer === "gang") {
        document.querySelector("#verhaal").textContent =
            "In de gang zie je een kastje, een deur met een codeslot en een nooduitgang zonder stroom. " +
            "De deur met het codeslot leidt naar de techniekruimte.";
    } else {
        document.querySelector("#verhaal").textContent =
            "Je bent in de techniekruimte. Onder de werkbank liggen onderdelen. De nooduitgang is terug in de gang.";
    }
}

/* STAP 3 - STARTEN EN INVOER CONTROLEREN

    === vergelijkt twee waarden zonder hun type te veranderen.
    = geeft een variabele een waarde. Dat is dus iets anders!
    <, >, <= en >= vergelijken hoe groot twee getallen zijn.
*/
function toonNaamTijdensTypen(event) {
    let getypteNaam = event.target.value.trim();
    if (getypteNaam === "") {
        console.log("Naam-preview: de naam is leeg.");
        document.querySelector("#naamPreview").textContent = "Typ je naam...";
    } else {
        console.log("Naam-preview: er is een naam ingevuld.", getypteNaam);
        document.querySelector("#naamPreview").textContent = "Je typt: " + getypteNaam;
    }
}

function resetSpeltoestand() {
    // Ook bij een tweede spel moeten ALLE voorwerpen en deuren opnieuw beginnen.
    kamer = "klaslokaal";
    gestart = false;
    gameOver = false;
    gewonnen = false;
    heeftSleutel = false;
    klasDoorzocht = false;
    gangDoorzocht = false;
    techniekDoorzocht = false;
    aanwijzingEen = false;
    aanwijzingTwee = false;
    codeDeurOpen = false;
    heeftBatterij = false;
    heeftKabel = false;
    heeftNoodvoeding = false;
    document.querySelector("#code").value = "";
}

function startGame(event) {
    event.preventDefault(); // Voorkom dat de browser het formulier verstuurt.

    // Lees de invoer eerst apart. Ongeldige invoer verandert het spel nog niet.
    let ingevuldeNaam = document.querySelector("#playername").value.trim();
    let gekozenPersonage = document.querySelector("#personage").value;
    let scoreTekst = document.querySelector("#score").value.trim();
    let energieTekst = document.querySelector("#levens").value.trim();
    let ingevuldeScore = Number(scoreTekst);
    let ingevuldeEnergie = Number(energieTekst);

    // return stopt deze functie direct. Het spel start dan dus nog niet.
    if (ingevuldeNaam === "") {
        console.log("Start geweigerd: de naam is leeg.");
        toonResultaat("Vul eerst je naam in; alleen spaties tellen niet als naam.");
        return;
    }

    if (gekozenPersonage !== "Hacker" && gekozenPersonage !== "Detective" && gekozenPersonage !== "Docent") {
        console.log("Start geweigerd: onbekend personage.", gekozenPersonage);
        toonResultaat("Kies Hacker, Detective of Docent.");
        return;
    }

    // Number.isInteger() controleert een heel, eindig getal (geen tekst of komma).
    if (scoreTekst === "" || !Number.isInteger(ingevuldeScore) || ingevuldeScore < 0 || ingevuldeScore > 1000) {
        console.log("Start geweigerd: ongeldige score.", scoreTekst);
        toonResultaat("Vul een hele startscore van 0 tot en met 1000 in.");
        return;
    }

    if (energieTekst === "" || !Number.isInteger(ingevuldeEnergie) || ingevuldeEnergie < 1 || ingevuldeEnergie > 20) {
        console.log("Start geweigerd: ongeldige energie.", energieTekst);
        toonResultaat("Vul een hele starthoeveelheid energie van 1 tot en met 20 in.");
        return;
    }

    resetSpeltoestand();
    playername = ingevuldeNaam;
    personage = gekozenPersonage;
    score = ingevuldeScore;
    levens = ingevuldeEnergie;
    gestart = true;

    if (personage === "Docent") {
        levens = levens + 2;
        console.log("Start: Docent-skill, 2 extra energie.", levens);
    } else {
        console.log("Start: dit personage krijgt geen extra startenergie.", personage, levens);
    }

    toonKamer();
    toonResultaat("Welkom " + playername + "! Onderzoek de ruimte en probeer te ontsnappen.");
}

/* STAP 4 - MAG DE SPELER NOG EEN ACTIE UITVOEREN?

    ! betekent NIET: !gestart is true zolang gestart false is.
    Elke spelactie vraagt eerst toestemming aan deze functie.
    Ook een directe functie-aanroep in de console wordt zo gecontroleerd.
*/
function magSpelen() {
    if (!gestart || gameOver) {
        console.log("Actie geblokkeerd: niet gestart of afgelopen.", gestart, gameOver);
        toonResultaat("Start eerst een nieuw spel. Na winst of verlies kun je opnieuw beginnen.");
        return false;
    } else if (levens <= 0) {
        // Zo werkt de controle ook als je levens bewust in de Console op 0 zet.
        levens = 0;
        gameOver = true;
        console.log("Actie geblokkeerd: levens <= 0 is true.");
        toonResultaat("Je energie is op. Je hebt verloren. Kies Reset spel en personage om opnieuw te beginnen.");
        return false;
    } else {
        console.log("Actie toegestaan: het spel is actief.", gestart, gameOver);
        return true;
    }
}

/* STAP 5 - ONDERZOEKEN EN VOORWERPEN VERZAMELEN

    if wordt als eerste getest. Is die voorwaarde false?
    Dan probeert JavaScript de else if. De else is het overgebleven geval.
    Binnen één if / else if / else wordt maar één tak uitgevoerd.
*/
function kijkRond() {
    if (!magSpelen()) return;

    if (kamer === "klaslokaal") {
        klasDoorzocht = true;
        aanwijzingEen = true;
        console.log("Onderzoeken: klaslokaal. Eerste codehelft ontdekt: 18.");

        if (personage === "Detective") {
            aanwijzingTwee = true;
            console.log("Detective-skill: ook de tweede codehelft ontdekt: 42.");
            toonResultaat("Je vindt een sleutelplek bij het bureau en het briefje 'Eerst 18'. " +
                "Als Detective ontdek je ook de verborgen tekst 'Daarna 42'. De code is 1842.");
        } else {
            console.log("Onderzoeken: alleen de eerste codehelft is hier zichtbaar.", personage);
            toonResultaat("Je ontdekt een sleutelplek bij het bureau en het briefje 'Eerst 18'. " +
                "De tweede helft van de code moet ergens anders zijn. Gebruik Pak voorwerp om de sleutel mee te nemen.");
        }
    } else if (kamer === "gang") {
        gangDoorzocht = true;
        aanwijzingTwee = true;
        console.log("Onderzoeken: gang. Tweede codehelft ontdekt: 42.");
        toonResultaat("In het kastje vind je een batterijplek en het briefje 'Daarna 42'. " +
            "Zet de twee codehelften achter elkaar: eerst 18, daarna 42.");
    } else {
        techniekDoorzocht = true;
        console.log("Onderzoeken: techniekruimte. Kabelplek ontdekt.");
        toonResultaat("Je vindt een kabelplek onder de werkbank. Met een batterij en een kabel kun je een noodvoeding maken.");
    }
}

function pakVoorwerp() {
    if (!magSpelen()) return;

    if (kamer === "klaslokaal") {
        if (!klasDoorzocht) {
            console.log("Sleutel pakken geweigerd: klasDoorzocht is false.");
            toonResultaat("Kijk eerst rond om te ontdekken waar de sleutel ligt.");
        } else if (heeftSleutel === true) {
            console.log("Sleutel pakken: al in bezit, geen extra punten.", score);
            toonResultaat("Je hebt de sleutel al. Je krijgt niet opnieuw punten.");
        } else {
            heeftSleutel = true;
            score = score + 10;
            console.log("Sleutel pakken gelukt: +10 punten.", score);
            toonResultaat("Je pakt de sleutel. Je krijgt 10 punten.");
        }
    } else if (kamer === "gang") {
        if (!gangDoorzocht) {
            console.log("Batterij pakken geweigerd: gangDoorzocht is false.");
            toonResultaat("Onderzoek eerst de gang om de batterij te vinden.");
        } else if (heeftBatterij === true) {
            console.log("Batterij pakken: al verzameld, geen extra punten.", score);
            toonResultaat("Je hebt de batterij al verzameld. Je krijgt niet opnieuw punten.");
        } else {
            heeftBatterij = true;
            score = score + 5;
            console.log("Batterij pakken gelukt: +5 punten.", score);
            toonResultaat("Je pakt de batterij. Je krijgt 5 punten.");
        }
    } else {
        if (!techniekDoorzocht) {
            console.log("Kabel pakken geweigerd: techniekDoorzocht is false.");
            toonResultaat("Onderzoek eerst de techniekruimte om de kabel te vinden.");
        } else if (heeftKabel === true) {
            console.log("Kabel pakken: al verzameld, geen extra punten.", score);
            toonResultaat("Je hebt de kabel al verzameld. Je krijgt niet opnieuw punten.");
        } else {
            heeftKabel = true;
            score = score + 5;
            console.log("Kabel pakken gelukt: +5 punten.", score);
            toonResultaat("Je pakt de kabel. Je krijgt 5 punten.");
        }
    }
}

/* STAP 6 - DEUREN EN DE CODE CONTROLEREN */
function openDeur() {
    if (!magSpelen()) return;

    if (kamer === "klaslokaal") {
        if (heeftSleutel === true) {
            kamer = "gang";
            console.log("Klasdeur geopend: heeftSleutel === true.");
            toonKamer();
            toonResultaat("Je gebruikt de sleutel en loopt naar de gang.");
        } else {
            console.log("Klasdeur gesloten: heeftSleutel === true is false.");
            toonResultaat("De deur zit op slot. Zoek en pak eerst de sleutel.");
        }
    } else if (kamer === "gang") {
        if (codeDeurOpen === true) {
            kamer = "techniekruimte";
            console.log("Techniekdeur geopend: codeDeurOpen is true.");
            toonKamer();
            toonResultaat("Je loopt door de ontgrendelde deur naar de techniekruimte.");
        } else {
            console.log("Techniekdeur gesloten: codeDeurOpen is false.");
            toonResultaat("Voer eerst de juiste code in bij het codeslot.");
        }
    } else {
        console.log("Deur: je bent al in de laatste kamer.");
        toonResultaat("Hier is geen volgende kamer. Gebruik Ga terug om naar de gang te gaan.");
    }
}

function controleerCode(event) {
    event.preventDefault();
    if (!magSpelen()) return;

    let ingevoerdeCode = document.querySelector("#code").value.trim();

    if (kamer !== "gang") {
        console.log("Code geweigerd: het codeslot is alleen in de gang.", kamer);
        toonResultaat("Het codeslot staat in de gang. Ga daar eerst naartoe.");
    } else if (codeDeurOpen === true) {
        console.log("Code: de deur is al ontgrendeld, geen nieuwe beloning.", score);
        toonResultaat("De deur is al ontgrendeld. Je krijgt niet opnieuw punten. Gebruik Open deur.");
    } else if (!aanwijzingEen || !aanwijzingTwee) {
        // OF: één ontbrekende aanwijzing is genoeg om deze actie tegen te houden.
        console.log("Code geweigerd: minstens één aanwijzing ontbreekt.", aanwijzingEen, aanwijzingTwee);
        toonResultaat("Ontdek eerst beide code-aanwijzingen. Kijk rond in het klaslokaal en in de gang.");
    } else if (ingevoerdeCode === "") {
        console.log("Code leeg: geen energie verloren.", levens);
        toonResultaat("Vul eerst een code in. Een leeg veld kost geen energie.");
    } else if (ingevoerdeCode === "1842") {
        codeDeurOpen = true;
        score = score + 15;
        console.log("Code correct: 1842 === 1842, deur ontgrendeld en +15 punten.", score);
        toonResultaat("De code klopt! Je krijgt 15 punten. Gebruik Open deur om de techniekruimte in te gaan.");
    } else {
        let energieKosten = 2;
        if (personage === "Hacker") {
            energieKosten = 1;
            console.log("Hacker-skill: verkeerde code kost 1 energie.");
        } else {
            console.log("Verkeerde code: dit personage verliest 2 energie.", personage);
        }

        levens = levens - energieKosten;
        console.log("Code fout. Resterende energie:", levens);

        if (levens <= 0) {
            // Ook een negatieve uitkomst betekent verlies. Toon minimaal nul.
            levens = 0;
            gameOver = true;
            console.log("Verloren: levens <= 0 is true. Het spel stopt.");
            toonResultaat("Je energie is op. Je hebt verloren. Kies Reset spel en personage om het nog eens te proberen.");
        } else {
            console.log("Nog niet verloren: levens <= 0 is false.", levens);
            toonResultaat("Verkeerde code! Je verliest " + energieKosten + " energie. Bekijk je aanwijzingen opnieuw.");
        }
    }
}

function gaTerug() {
    if (!magSpelen()) return;

    if (kamer === "techniekruimte") {
        kamer = "gang";
        console.log("Terug: van techniekruimte naar gang.");
        toonKamer();
        toonResultaat("Je loopt terug naar de gang. Hier is de nooduitgang.");
    } else if (kamer === "gang") {
        kamer = "klaslokaal";
        console.log("Terug: van gang naar klaslokaal.");
        toonKamer();
        toonResultaat("Je loopt terug naar het klaslokaal. Je houdt je verzamelde voorwerpen.");
    } else {
        console.log("Terug: geen vorige kamer vanuit het klaslokaal.");
        toonResultaat("Je bent in de eerste kamer. Open de deur om verder te gaan.");
    }
}

/* STAP 7 - COMBINEREN EN ONTSNAPPEN

    && betekent EN: beide voorwaarden moeten true zijn.
    Bij de noodvoeding heb je dus de batterij EN de kabel nodig.
*/
function combineerVoorwerpen() {
    if (!magSpelen()) return;

    if (heeftNoodvoeding === true) {
        console.log("Combineren: noodvoeding bestaat al, geen extra punten.", score);
        toonResultaat("Je hebt de noodvoeding al gemaakt. Je krijgt niet opnieuw punten.");
    } else if (heeftBatterij === true && heeftKabel === true) {
        heeftNoodvoeding = true;
        score = score + 10;
        // De onderdelen blijven 'verzameld', zodat je ze niet opnieuw kunt pakken.
        console.log("Combineren gelukt: batterij EN kabel aanwezig, +10 punten.", score);
        toonResultaat("Je combineert de batterij en de kabel tot een noodvoeding. Je krijgt 10 punten. Ga naar de nooduitgang in de gang.");
    } else {
        console.log("Combineren mislukt: batterij EN kabel is false.", heeftBatterij, heeftKabel);
        toonResultaat("Je hebt zowel de batterij uit de gang als de kabel uit de techniekruimte nodig.");
    }
}

function ontsnap() {
    if (!magSpelen()) return;

    if (kamer !== "gang") {
        console.log("Ontsnappen geweigerd: je staat niet in de gang.", kamer);
        toonResultaat("De nooduitgang is in de gang. Ga daar eerst naartoe.");
    } else if (heeftNoodvoeding === true && score >= 30) {
        gewonnen = true;
        gameOver = true;
        console.log("Gewonnen: noodvoeding aanwezig EN score >= 30.", heeftNoodvoeding, score);
        toonResultaat("Gewonnen, " + playername + "! Je sluit de noodvoeding aan en ontsnapt uit Aventus met " + score + " punten.");
    } else if (heeftNoodvoeding === false) {
        console.log("Ontsnappen geweigerd: de noodvoeding ontbreekt.");
        toonResultaat("De nooduitgang heeft geen stroom. Combineer eerst de batterij en de kabel.");
    } else {
        console.log("Ontsnappen geweigerd: score >= 30 is false.", score);
        toonResultaat("Je hebt de noodvoeding, maar nog geen 30 punten. Verzamel eerst voldoende punten.");
    }
}

function herstartGame() {
    resetSpeltoestand();
    playername = "";
    personage = "";
    score = 0;
    levens = 6;
    document.querySelector("#spelerFormulier").reset();
    document.querySelector("#naamPreview").textContent = "Typ je naam...";
    document.querySelector("#verhaal").textContent = "Vul je spelergegevens in en start een nieuw avontuur.";
    console.log("Herstart: alle spelgegevens teruggezet; wachten op de speler.");
    toonResultaat("Klaar voor een nieuw spel. Kies een personage en klik op Start nieuw avontuur.");
    document.querySelector("#playername").focus();
}

/* STAP 8 - KOPPEL DE EVENTS (ÉÉN KEER)

    De functienaam zonder () betekent: voer de functie pas bij het event uit.
    De twee formulieren gebruiken submit. De actieknoppen gebruiken click.
*/
document.querySelector("#playername").addEventListener("input", toonNaamTijdensTypen);
document.querySelector("#spelerFormulier").addEventListener("submit", startGame);
document.querySelector("#codeFormulier").addEventListener("submit", controleerCode);
document.querySelector("#kijkKnop").addEventListener("click", kijkRond);
document.querySelector("#pakKnop").addEventListener("click", pakVoorwerp);
document.querySelector("#deurKnop").addEventListener("click", openDeur);
document.querySelector("#terugKnop").addEventListener("click", gaTerug);
document.querySelector("#combineerKnop").addEventListener("click", combineerVoorwerpen);
document.querySelector("#ontsnapKnop").addEventListener("click", ontsnap);
document.querySelector("#herstartKnop").addEventListener("click", herstartGame);

toonSpelergegevens();
console.log("Les 4 is geladen. Start het spel en volg de gekozen if-takken in deze console.");
