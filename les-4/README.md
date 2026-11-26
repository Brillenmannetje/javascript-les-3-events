# Les 4 — Keuzes en game-logica

**Je game reageert op acties van de speler. Deze week bepaal je wanneer een actie mag slagen en wat de gevolgen zijn.**

Je maakt van losse interacties een speelbaar avontuur. De speler gebruikt aanwijzingen, verzamelt en combineert voorwerpen en onderzoekt meerdere ruimtes om te ontsnappen. Verkeerde codes kosten energie. Het gekozen personage krijgt een skill die echt invloed heeft op het spel.

Dit is de wekelijkse **⚡ Frontend games-teamchallenge**. Je werkt verder aan je bestaande text-adventuregame. De game in deze map is een volledig uitgewerkt voorbeeld: *Escape uit Aventus*. Gebruik de uitleg om de logica te begrijpen en zelf toe te passen.

## 1. Begin hier

1. Open [index.html](./index.html) in je browser. Je kunt ook Live Server gebruiken.
2. Druk op **F12** en open **Console**. Hier zie je welke voorwaarden worden uitgevoerd.
3. Lees een actie en **voorspel eerst** wat er gebeurt. Kun je bijvoorbeeld meteen een deur openen?
4. Speel de game en vergelijk de uitkomst met je voorspelling.
5. Open [script.js](./script.js) en onderzoek steeds één functie. Lees ook de opmerkingen in de code.
6. Maak daarna een eigen variant in je bestaande game. Verander bijvoorbeeld een voorwerp, een voorwaarde of een gevolg. Test beide mogelijke uitkomsten.

| Bestand | Wat vind je erin? |
| --- | --- |
| [index.html](./index.html) | De structuur: invoervelden, knoppen en plekken voor verhaaltekst. |
| [style.css](./style.css) | De vormgeving: kleuren, afstanden en indeling. |
| [script.js](./script.js) | Spelergegevens, events en alle beslissingen van de game. |
| [TESTPLAN.md](./TESTPLAN.md) | Stappen waarmee je de verschillende routes test. |
| [AI-PROMPT-LOG.md](./AI-PROMPT-LOG.md) | Een invulbaar logboek voor je eigen AI-gebruik. |

Terugkijken kan bij de [uitleg van les 3](../LEESMIJ.txt) en het [moduleoverzicht](../README.md). De bestanden in deze lesmap vormen samen één zelfstandige game. De spelgegevens verdwijnen wanneer je de pagina opnieuw laadt.

## 2. Van een klik naar een beslissing

In les 3 leerde je reageren op **events**. Een klik start bijvoorbeeld een functie. In deze les controleert die functie eerst of een actie mag slagen.

- Het **event** bepaalt **wanneer** de code wordt uitgevoerd: wanneer je op de deurknop klikt.
- De **voorwaarde** bepaalt **of** de actie lukt: heeft de speler de sleutel?
- De **uitkomst** is het gevolg: de deur gaat open, of de speler krijgt een aanwijzing.

Een klein voorbeeld:

```js
if (heeftSleutel === true) {
    console.log("TAK: de speler heeft de sleutel; deur mag open.");
} else {
    console.log("TAK: geen sleutel; deur blijft dicht.");
}
```

Lees dit hardop: **als** `heeftSleutel` gelijk is aan `true`, voer dan het eerste blok uit. **Anders** voer je het tweede blok uit. Er wordt hier steeds precies één blok uitgevoerd.

De ronde haakjes `(...)` bevatten de voorwaarde. De accolades `{ ... }` bevatten de regels die bij die uitkomst horen. Laat de accolades staan en spring binnen een blok in; zo kun je zien welke regels bij elkaar horen.

## 3. Variabelen onthouden wat er al gebeurd is

Een variabele bewaart een waarde. Samen vormen de variabelen de **toestand van de game**: hoe staat het spel er op dit moment voor?

| Spelergegeven | Voorbeeld | Betekenis |
| --- | --- | --- |
| `playername` | `"Sam"` | De naam van de speler; dit is tekst. |
| `personage` | `"Hacker"` | Het gekozen personage; dit is tekst. |
| `score` | `10` | Het aantal punten; dit is een getal. |
| `levens` | `6` | De resterende energie; dit is een getal. |
| `heeftSleutel` | `false` | Wel of geen sleutel; dit is een boolean. |

Deze spelergegevens komen terug uit de eerdere lessen. In het overzicht op de pagina staat **Energie**, terwijl de bestaande variabele `levens` blijft heten. Standaard begin je met 0 punten en 6 energie; de skill van de Docent geeft 2 extra energie. Je kunt de startscore en startenergie in het formulier aanpassen om andere waarden te testen.

Een **boolean** heeft twee mogelijke waarden: `true` (waar) en `false` (onwaar). Gebruik geen aanhalingstekens bij booleans:

```js
heeftSleutel = true;     // Boolean: de speler heeft de sleutel.
heeftSleutel = "true";   // Tekst: een ander soort waarde. Doe dit hier niet.
```

Met extra variabelen onthoudt de game onder andere in welke ruimte je staat, welke aanwijzingen je kent en of je de noodvoeding al hebt gemaakt. De pagina toont die gegevens; de variabelen bepalen de spelregels.

## 4. Vergelijken: is de voorwaarde waar?

Een vergelijking levert `true` of `false` op. `if` gebruikt dat antwoord om een keuze te maken.

| Teken | Betekenis | Voorbeeld | Wanneer is dit `true`? |
| --- | --- | --- | --- |
| `===` | Gelijk in waarde én type | `heeftSleutel === true` | De boolean is `true`. |
| `===` | Gelijk in waarde én type | `personage === "Hacker"` | De tekst is precies `"Hacker"`. |
| `>=` | Groter dan of gelijk aan | `score >= 30` | Bij 30 punten en hoger. |
| `>` | Groter dan | `levens > 0` | Als er nog minstens 1 energie is. |
| `<=` | Kleiner dan of gelijk aan | `levens <= 0` | Bij 0 of minder energie. |

Let op het verschil tussen **toekennen** en **vergelijken**:

```js
score = 10;       // Stop het getal 10 in de variabele score.
score === 10;     // Vraag: is score gelijk aan het getal 10?
```

Gebruik in een voorwaarde dus niet per ongeluk `if (score = 10)`. Daarmee verander je de score. `if (score === 10)` controleert de score.

### Invoer uit een formulier is tekst

Ook als iemand alleen cijfers typt, geeft `.value` tekst terug. Met `Number(...)` zet je die tekst om naar een getal:

```js
const scoreAlsTekst = "10";
const scoreAlsGetal = Number(scoreAlsTekst);

console.log(scoreAlsTekst === 10);  // false: tekst is geen getal.
console.log(scoreAlsGetal === 10);  // true: beide zijn het getal 10.
```

Controleer eerst of de invoer bruikbaar is. Lege tekst wordt met `Number("")` namelijk `0`, en `Number("hallo")` wordt `NaN` (geen geldig getal). De functie `startGame()` controleert daarom of de score en energie ingevulde, hele getallen binnen de toegestane grenzen zijn.

Een **toegangscode** hoeft geen getal te worden: je rekent er niet mee. In deze game blijft de code tekst en wordt die vergeleken met `"1842"`, ook tekst. Een lege code kost geen energie. Iedere andere niet-lege code, zoals `"0000"`, `"12"` of `"abcd"`, is fout en kost energie zodra je beide aanwijzingen kent.

## 5. Meer dan twee mogelijkheden: else if

Met `else if` voeg je een volgende mogelijkheid toe:

```js
if (levens <= 0) {
    console.log("TAK: je hebt geen energie meer.");
} else if (levens <= 2) {
    console.log("TAK: pas op, je energie is bijna op.");
} else {
    console.log("TAK: je hebt nog genoeg energie.");
}
```

JavaScript controleert van boven naar beneden. **Alleen de eerste passende tak** wordt uitgevoerd. Bij `levens = 0` zijn beide vergelijkingen waar, maar alleen de eerste tak wordt uitgevoerd. Daarom staat de strengste grens hier bovenaan.

Bij losse `if`-statements wordt iedere voorwaarde apart gecontroleerd. Daardoor kunnen meerdere blokken worden uitgevoerd. Kies een `if / else if / else`-keten wanneer je één van meerdere uitkomsten wilt.

## 6. Voorwaarden combineren

Soms moet meer dan één ding kloppen. Hiervoor gebruik je logische operatoren.

| Teken | Lees als | Klein voorbeeld |
| --- | --- | --- |
| `&&` | EN: beide voorwaarden moeten waar zijn | `score >= 30 && levens > 0` |
| `\|\|` | OF: minstens één voorwaarde moet waar zijn | `!gestart \|\| gameOver` |
| `!` | NIET: draai een boolean om | `!heeftSleutel` |

Bij `score = 30` en `levens = 2` is `score >= 30 && levens > 0` waar. Bij dezelfde score en `levens = 0` is de hele voorwaarde onwaar: niet beide delen zijn waar.

`!heeftSleutel` lees je als “de speler heeft de sleutel **niet**”. Als `heeftSleutel` `false` is, wordt `!heeftSleutel` dus `true`.

De game gebruikt `!gestart || gameOver` om te controleren of je **nog niet begonnen bent óf het spel al afgelopen is**. In beide gevallen worden spelacties geblokkeerd.

## 7. Waarom geeft een sleutel maar één keer punten?

De game moet onthouden dat de beloning al is gegeven:

```js
if (heeftSleutel === false) {
    heeftSleutel = true;
    score = score + 10;
    console.log("TAK: sleutel gepakt; 10 punten erbij.");
} else {
    console.log("TAK: sleutel was al gepakt; geen extra punten.");
}
```

Na de eerste keer is `heeftSleutel` `true`. Bij een volgende klik is de eerste vergelijking daardoor `false`. De speler komt nu in `else` terecht en krijgt geen nieuwe punten.

Dezelfde aanpak gebruik je voor een batterij, een kabel, een opgeloste code en het maken van de noodvoeding. Bij combineren controleer je dus zowel of de voorwerpen aanwezig zijn als of het combineren nog niet eerder is gelukt.

## 8. Een functie op tijd stoppen met return

Soms moet je een actie meteen afbreken. Bijvoorbeeld als de energie op is:

```js
function probeerActie() {
    if (levens <= 0) {
        console.log("TAK: actie gestopt; geen energie.");
        return;
    }

    console.log("TAK: de actie mag verdergaan.");
}
```

`return` stopt **de huidige functie**. De regels eronder worden tijdens die aanroep niet meer uitgevoerd. Het hele JavaScript-bestand stopt niet: een nieuwe klik kan nog steeds een andere functie starten.

In deze game beschermen zulke controles de spelregels. Je kunt bijvoorbeeld geen voorwerp uit een andere ruimte pakken en geen punten meer verdienen nadat de game is afgelopen.

## 9. Verander de gegevens en werk het scherm bij

Een waarde veranderen zet die niet vanzelf op de pagina. Een actie volgt daarom meestal deze volgorde:

1. **Controleer:** mag de actie slagen?
2. **Verander:** pas bijvoorbeeld de score, de ruimte of een boolean aan.
3. **Toon:** werk het spelersoverzicht en de verhaaltekst bij.
4. **Controleer in de console:** welke tak is uitgevoerd?

Het opnieuw tonen van de huidige gegevens heet ook wel **renderen**. Zo blijft wat je op het scherm ziet gelijk aan wat de game onthoudt. Gebruik `textContent` om tekst op de pagina te zetten. In [script.js](./script.js) werkt `toonSpelergegevens()` het overzicht bij. `toonResultaat()` toont een bericht en roept daarna `toonSpelergegevens()` aan.

Onderzoek de functies bijvoorbeeld in deze volgorde: `startGame()` → `kijkRond()` → `pakVoorwerp()` → `openDeur()` → `controleerCode()` → `combineerVoorwerpen()` → `ontsnap()`. Kijk daarna hoe `magSpelen()` acties blokkeert na het einde en hoe `herstartGame()` een nieuw spel voorbereidt.

## 10. Onderzoek het voorbeeldavontuur

Je onderzoekt drie ruimtes: het **klaslokaal**, de **gang** en de **techniekruimte**. Kijk in een ruimte eerst rond. Daarna kun je verder met wat je hebt ontdekt.

| Personage | Skill | Gevolg voor het spel |
| --- | --- | --- |
| Hacker | Omgaan met codes | Een verkeerde code kost 1 energie in plaats van 2. |
| Detective | Aanwijzingen herkennen | Vindt bij het rondkijken in het klaslokaal meteen beide aanwijzingen. |
| Docent | Extra voorbereiding | Krijgt 2 extra energie boven op de ingevulde startenergie. |

Met de standaardinstellingen beginnen Hacker en Detective met 6 energie en Docent met 8. Iedereen begint dan met 0 punten. Je kunt alleen ontsnappen als je in de gang bent, een noodvoeding hebt gemaakt en minstens 30 punten hebt. De noodvoeding sluit je tijdens het ontsnappen aan op de uitgang. Als een verkeerde code je energie tot 0 of lager terugbrengt, verlies je.

<details>
<summary>Bekijk de volledige voorbeeldroute en puntentelling</summary>

1. Start het spel en kijk rond in het klaslokaal. Je ontdekt de sleutel en aanwijzing **18**. De Detective ontdekt ook meteen **42**.
2. Pak de sleutel: **10 punten**. Open de deur naar de gang.
3. Kijk rond in de gang. Je ontdekt de batterij en aanwijzing **42**. Pak de batterij: **5 punten**.
4. Gebruik beide aanwijzingen voor code **1842**. Een juiste code ontgrendelt de techniekruimte en geeft één keer **15 punten**. Je hebt nu 30 punten.
5. Open de deur naar de techniekruimte en kijk rond. Pak de kabel: **5 punten**.
6. Combineer de batterij en kabel tot een noodvoeding. Je krijgt één keer **10 punten**. Dit mag in iedere ruimte zodra je beide voorwerpen hebt.
7. Ga terug naar de gang en gebruik de uitgang. Je sluit de noodvoeding aan en ontsnapt. De volledige route levert **45 punten** op als je met 0 begon en geen energieverlies tot 0 hebt gehad.

Bij combineren blijven `heeftBatterij` en `heeftKabel` in dit voorbeeld waar. De aparte boolean `heeftNoodvoeding` onthoudt dat je de onderdelen al hebt gecombineerd. Daardoor levert nogmaals combineren geen beloning op. De inventaris toont dan de noodvoeding in plaats van de losse onderdelen.

</details>

## 11. Jouw programmeeropdracht

Breid je **eigen bestaande text-adventuregame** uit met keuzes en game-logica. Laat de speler eerst iets ontdekken of verzamelen voordat een volgende stap mogelijk wordt. Gebruik de bestaande spelergegevens uit je game.

Maak minimaal vier situaties waarin een `if`-statement een beslissing neemt. Geschikte voorbeelden zijn:

1. Een deur controleren op een sleutel.
2. Een code controleren en bij een fout energie aftrekken.
3. Voorwerpen alleen combineren als ze allebei aanwezig zijn.
4. Controleren of de speler wint of verliest.

Gebruik ook `else`, `else if` en minimaal twee verschillende vergelijkingen, bijvoorbeeld `score >= 10`, `levens > 0`, `heeftSleutel === true` en `personage === "Hacker"`. Zorg dat minstens één uitkomst op de pagina verschijnt. Schrijf in je consoleberichten welke tak is gekozen en welke waarden je hebt gecontroleerd.

Werk per situatie: **voorspel → programmeer → test → leg uit**. Voeg pas daarna een volgende situatie toe.

## 12. Testen: kijk ook wanneer iets niet mag

Een game die één keer te winnen is, is nog niet volledig getest. Gebruik het [testplan](./TESTPLAN.md) om ook de andere routes te onderzoeken.

- Probeer een deur zonder sleutel én met sleutel.
- Pak hetzelfde voorwerp twee keer. Blijft de score de tweede keer gelijk?
- Vergelijk een verkeerde code als Hacker met dezelfde code als Docent.
- Test een grens met bijvoorbeeld score **29, 30 en 31** of energie **1 en 0**.
- Controleer steeds de tekst op de pagina, de spelergegevens én de Console.

Je kunt in de Console op je eigen lokale voorbeeld bewust waarden veranderen:

```js
score = 29;
console.log("Voldoende punten?", score >= 30); // false

score = 30;
console.log("Voldoende punten?", score >= 30); // true

heeftSleutel = false;
console.log("Deur mag open?", heeftSleutel === true); // false
```

Een losse wijziging in de Console werkt het scherm niet automatisch bij. Voer `toonSpelergegevens()` uit om het overzicht bij te werken, of klik op een passende spelactie om de controle en schermupdate te laten uitvoeren. Volg voor een echte uitgangstest de beginconditie in het testplan: ook de ruimte, noodvoeding en spelstatus moeten kloppen. Start na een handmatige wijziging opnieuw voor een schone test.

Kun je een fout niet verklaren? Lees de rode melding, open het genoemde regelnummer en controleer de variabelenaam, de accolades en de waarde en het type van je gegevens.

## 13. Controlelijst en inleveren

Controleer je eigen werk:

- [ ] Ik werk verder in mijn bestaande text-adventuregame.
- [ ] Ik gebruik minimaal vier `if`-statements voor spelbeslissingen.
- [ ] Ik gebruik minimaal één `else` en één `else if`.
- [ ] Ik gebruik minimaal twee verschillende vergelijkingen.
- [ ] Mijn voorwaarden gebruiken bestaande spelergegevens.
- [ ] Minstens één keuze geeft een zichtbare uitkomst op de pagina.
- [ ] Met `console.log()` kan ik zien welke tak wordt uitgevoerd.
- [ ] Ik heb verschillende waarden en routes getest en de uitkomsten genoteerd.
- [ ] Er staan geen onverklaarde foutmeldingen in de browserconsole.
- [ ] Ik kan uitleggen waarom mijn voorwaarden `true` of `false` opleveren.
- [ ] Mijn werk is opgeslagen in Git.

Sla eerst je bestanden op. Voer deze opdrachten uit in je eigen gekloonde repository die de docent voor de opdracht heeft aangeleverd:

```bash
git status
git add .
git commit -m "Les 4: keuzes en game-logica toegevoegd"
git push
```

Controleer bij `git status` welke bestanden meegaan. Open na de push je repository op GitHub, open de nieuwe commit en kopieer het adres van die commit.

**Lever in:**

- Je ingevulde [AI-promptlog](./AI-PROMPT-LOG.md), met je werkelijke prompts en wat je ermee hebt gedaan.
- De **link naar je commit**.
- Een **screenshot van je werkende website**, waarop een gevolg van je game-logica zichtbaar is.

## 14. Wat kun je na deze opdracht?

- De toestand van je game bijhouden met variabelen en booleans.
- Beslissingen programmeren met `if`, `else if` en `else`.
- Waarden vergelijken met bijvoorbeeld `===` en `<=`.
- Voorwaarden combineren met `&&`, `||` en `!`.
- Voorkomen dat dezelfde actie meerdere keren dezelfde beloning oplevert.
- Een win- en verliessituatie programmeren.
- Verschillende routes door je code testen.

## Bronnen

- [W3Schools — if, else en else if](https://www.w3schools.com/js/js_if_else.asp)
- [W3Schools — vergelijkingen en logische operatoren](https://www.w3schools.com/js/js_comparisons.asp)
- [MDN — if...else](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/if...else)
- [W3Schools — for-lussen](https://www.w3schools.com/js/js_loop_for.asp), als extra vooruitblik; een lus is geen voorwaarde voor deze opdracht.
- PowerPoint: wordt later door de docent toegevoegd.
- Video over JavaScript `if/else`: wordt later door de docent toegevoegd.
