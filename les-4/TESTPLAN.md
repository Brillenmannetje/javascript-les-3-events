# Testplan — Les 4

Test niet alleen of je kunt winnen, maar ook of de game acties terecht tegenhoudt. Dit is een **invulbaar testplan**, geen verslag van al uitgevoerde studenttests. De kolom *Werkelijke uitkomst* is bewust leeg.

## Zo test je

1. Open [index.html](./index.html) en open met **F12 → Console** de browserconsole.
2. Start opnieuw voor een test die andere beginwaarden nodig heeft.
3. Breng het spel in de beschreven beginconditie.
4. Schrijf eerst op wat je verwacht. Voer daarna de actie uit.
5. Controleer de pagina én de console. Noteer de werkelijke uitkomst en of deze klopt.
6. Zoek bij een verschil de bijbehorende functie in [script.js](./script.js).

**Naam/team:** …

**Datum:** …

**Browser:** …

**Geteste commit of versie:** …

Een **schone start** betekent: klik op **Reset spel en personage**, kies een naam en personage en klik op **Start nieuw avontuur**. Laat startscore op 0 en startenergie op 6 staan. Beginwaarden: klaslokaal, score 0, geen voorwerpen, aanwijzingen of noodvoeding. Energie is 6 voor Hacker en Detective, 8 voor Docent door de skill.

Een **voorbereide codetest** betekent: kies het genoemde personage, kijk rond in het klaslokaal, pak de sleutel, ga naar de gang en kijk daar rond. Je kent nu beide aanwijzingen. Pak voor een scorevergelijking in dit testplan ook de batterij: de score is dan 15.

## A. Start, ruimtes en eenmalige beloningen

| Nr. | Beginconditie | Actie | Verwachte uitkomst | Werkelijke uitkomst / goed? |
| --- | --- | --- | --- | --- |
| A1 | Schone start als Hacker. | Bekijk het overzicht. | Klaslokaal, score 0, energie 6. Geen voorwerpen of aanwijzingen. | |
| A2 | Schone start als Detective. | Bekijk het overzicht en kijk rond. | Energie 6. Bij rondkijken ontdek je beide aanwijzingen: 18 en 42. | |
| A3 | Schone start als Docent. | Bekijk het overzicht en kijk rond. | Energie 8. Bij rondkijken ontdek je aanwijzing 18. | |
| A4 | Nieuwe game is nog niet gestart. | Bekijk de spelacties. | Je kunt nog geen spelvoortgang of punten krijgen. | |
| A5 | Schone start, geen sleutel. | Probeer de deur te openen. | Je blijft in het klaslokaal; een melding legt uit dat je de sleutel nodig hebt. | |
| A6 | Schone start, nog niet rondgekeken. | Probeer de sleutel te pakken. | Je moet eerst rondkijken; geen sleutel en geen punten. | |
| A7 | In het klaslokaal rondgekeken, sleutel nog niet gepakt. | Pak de sleutel. | Sleutel aanwezig; score van 0 naar 10. | |
| A8 | Sleutel is al gepakt; score 10. | Probeer dezelfde sleutel opnieuw te pakken. | Geen tweede sleutelbeloning; score blijft 10. | |
| A9 | Sleutel aanwezig. | Open de deur. | Je komt in de gang; de locatie en verhaaltekst veranderen. | |
| A10 | In de gang, nog niet rondgekeken. | Probeer de batterij te pakken. | Eerst onderzoeken; geen batterij en geen punten. | |
| A11 | In de gang rondgekeken; score 10. | Pak de batterij en probeer dat nogmaals. | Eerste keer score 15; tweede keer blijft de score 15. | |
| A12 | In de gang, techniekruimte nog vergrendeld. | Probeer de deur naar de techniekruimte te openen. | Je blijft in de gang; de code moet eerst goed zijn. | |
| A13 | In de gang. | Ga terug naar het klaslokaal en weer naar de gang. | Je wisselt van ruimte; de verzamelde voorwerpen en score blijven bewaard. | |

## B. Codes, invoer en skills

Gebruik bij verkeerde codes **0000**. Dit is een complete code van vier cijfers die niet overeenkomt met de juiste code.

| Nr. | Beginconditie | Actie | Verwachte uitkomst | Werkelijke uitkomst / goed? |
| --- | --- | --- | --- | --- |
| B1 | Hacker in de gang, alleen aanwijzing 18 bekend. | Vul 1842 in en controleer de code. | Code wordt nog niet geaccepteerd: eerst beide aanwijzingen vinden. Geen energieverlies of punten. | |
| B2 | Detective heeft rondgekeken in het klaslokaal, sleutel gepakt en is in de gang. Nog niet in de gang rondgekeken. | Controleer code 1842. | Dankzij de skill zijn beide aanwijzingen al bekend. De techniekruimte wordt ontgrendeld; één keer 15 punten erbij. | |
| B3 | Voorbereide codetest als Hacker: energie 6, score 15. | Controleer 0000. | Verkeerde code; energie wordt 5. Score blijft 15. De console meldt de gekozen tak. | |
| B4 | Voorbereide codetest als Detective: energie 6, score 15. | Controleer 0000. | Verkeerde code; energie wordt 4. Score blijft 15. | |
| B5 | Voorbereide codetest als Docent: energie 8, score 15. | Controleer 0000. | Verkeerde code; energie wordt 6. Score blijft 15. | |
| B6 | Voorbereide codetest, nog geen fout gemaakt. | Laat de code leeg en probeer deze te controleren. | Een melding vraagt om geldige invoer. Geen punten, energieverlies of ontgrendeling. | |
| B7 | Voorbereide codetest als Hacker, nog geen fout gemaakt; energie 6. | Probeer achtereenvolgens 12 en abcd als code. | Beide zijn niet-lege foute codes. Energie gaat 6 → 5 → 4; geen punten of ontgrendeling. | |
| B8 | Voorbereide codetest: score 15. | Controleer 1842. | Juiste code; score wordt 30 en de techniekruimte wordt ontgrendeld. Je staat nog in de gang. | |
| B9 | Juiste code al geaccepteerd; score 30. | Probeer 1842 nogmaals te controleren. | Geen tweede beloning; score blijft 30. | |
| B10 | Techniekruimte ontgrendeld. | Open de deur naar de techniekruimte. | Je komt in de techniekruimte. | |

## C. Combineren, winnen en verliezen

| Nr. | Beginconditie | Actie | Verwachte uitkomst | Werkelijke uitkomst / goed? |
| --- | --- | --- | --- | --- |
| C1 | In de gang, minstens 30 punten, geen noodvoeding. | Probeer de uitgang. | Je ontsnapt nog niet: de nooduitgang heeft stroom nodig. | |
| C2 | In de techniekruimte, nog niet rondgekeken. | Probeer de kabel te pakken. | Eerst onderzoeken; geen kabel of extra punten. | |
| C3 | In de techniekruimte rondgekeken; score 30. | Pak de kabel en probeer dat nogmaals. | Eerste keer score 35; tweede keer blijft de score 35. | |
| C4 | In de techniekruimte, wel kabel maar geen batterij. Sla voor deze route het pakken van de batterij over. | Probeer te combineren. | Geen noodvoeding en geen combinatiebeloning; de game meldt dat beide onderdelen nodig zijn. | |
| C5 | In de techniekruimte, batterij aanwezig, kabel nog niet gepakt. | Probeer te combineren. | Geen noodvoeding en geen combinatiebeloning; de kabel ontbreekt. | |
| C6 | Batterij en kabel aanwezig, nog niet gecombineerd; speler is terug in de gang. | Combineer de voorwerpen. | Ook in de gang mag je combineren. Je krijgt de noodvoeding en één keer 10 punten. | |
| C7 | In de techniekruimte, batterij en kabel aanwezig, geen noodvoeding, score 35. | Combineer de voorwerpen. | Noodvoeding gemaakt; score wordt 45. | |
| C8 | Noodvoeding is al gemaakt; score 45. | Probeer nogmaals te combineren. | Je houdt de noodvoeding; score blijft 45. | |
| C9 | Volledige route gespeeld, noodvoeding aanwezig, score 45, energie boven 0. | Ga terug naar de gang en gebruik de uitgang. | Je sluit de noodvoeding aan en wint; de pagina toont de ontsnapping. | |
| C10 | Je hebt gewonnen. | Probeer nog spelacties te gebruiken. | Geen nieuwe punten, energieverlies of voortgang; de eindstatus blijft staan. | |
| C11 | Voorbereide codetest als Detective; energie 6. | Geef drie keer code 0000. | Energie gaat 6 → 4 → 2 → 0; je verliest bij 0. De verliesmelding verschijnt. | |
| C12 | Voorbereide codetest als Hacker; energie 6. | Geef zes keer code 0000. | Iedere fout kost 1; pas bij de zesde fout verlies je. | |
| C13 | Voorbereide codetest als Docent; energie 8. | Geef vier keer code 0000. | Iedere fout kost 2; bij de vierde fout verlies je. | |
| C14 | Je hebt verloren. | Probeer nog spelacties te gebruiken. | Geen voortgang of beloningen meer; de eindstatus blijft staan. | |
| C15 | Je hebt gewonnen of verloren. | Start opnieuw en kies een ander personage. | Alle spelvoortgang is teruggezet. Het nieuwe personage krijgt de juiste startenergie en skill. | |

## D. Bewust waarden wijzigen: grenzen en typen

Deze tests doe je in je **eigen lokale voorbeeld**, met de browserconsole. Je verandert tijdelijk gegevens om een specifieke voorwaarde te onderzoeken. Start na iedere test opnieuw. De variabelen in deze game kun je in de Console bij naam gebruiken.

Voor D1, D2 en D3: speel eerst tot je de noodvoeding hebt gemaakt, ga terug naar de gang en gebruik de uitgang **nog niet**. Zorg dat je nog energie hebt. Voer daarna de genoemde wijziging in de Console uit en klik op de uitgang. Een losse variabelewijziging werkt het scherm niet vanzelf bij; met `toonSpelergegevens()` kun je het overzicht alvast bijwerken.

| Nr. | Beginconditie | Actie of consolecode | Verwachte uitkomst | Werkelijke uitkomst / goed? |
| --- | --- | --- | --- | --- |
| D1 | Gang, noodvoeding aanwezig, game nog bezig, energie boven 0. | `score = 29;` en daarna de uitgang proberen. | `score >= 30` is `false`; je wint nog niet. | |
| D2 | Zelfde beginconditie als D1. | `score = 30;` en daarna de uitgang proberen. | `score >= 30` is `true`; je wint. | |
| D3 | Zelfde beginconditie als D1. | `score = 31;` en daarna de uitgang proberen. | `score >= 30` is `true`; je wint ook met meer dan 30 punten. | |
| D4 | In het klaslokaal, game bezig. | `heeftSleutel = false;` en daarna de deur proberen. | De deur blijft dicht. Leg uit waarom `heeftSleutel === true` nu `false` is. | |
| D5 | In het klaslokaal, game bezig. | `heeftSleutel = true;` en daarna de deur proberen. | De deur mag open. Dit is een tijdelijke testinstelling, geen normale spelroute. | |
| D6 | Voorbereide codetest als Hacker, game bezig. | `levens = 1;` en daarna code 0000 controleren. | Energie wordt 0; verlies. Geen extra beurt bij 0. | |
| D7 | Voorbereide codetest als Detective, game bezig. | `levens = 1;` en daarna code 0000 controleren. | Je verliest; de weergegeven energie wordt niet negatief. | |
| D8 | Console open. | `console.log("1842" === 1842);` | `false`: de eerste waarde is tekst, de tweede een getal. | |
| D9 | Console open. | `console.log(Number("1842") === 1842);` | `true`: beide waarden zijn nu getallen. | |
| D10 | Console open. | `console.log("true" === true);` | `false`: de tekst `"true"` is niet de boolean `true`. | |
| D11 | Console open. | `console.log(30 >= 30 && 0 > 0);` | `false`: de score is voldoende, maar de energie is niet boven 0. | |
| D12 | Console open. | `console.log(!false);` | `true`: `!` draait de boolean om. | |
| D13 | Een spel is gestart en nog niet afgelopen. | `levens = 0;` en daarna Kijk rond. | De controle aan het begin van de actie stopt het spel: je verliest zonder de ruimte verder te onderzoeken. | |

## E. Eindcontrole en uitleg

- [ ] Minstens één succesvolle én één geblokkeerde actie is zichtbaar op de pagina getest.
- [ ] De consoleberichten laten zien welke voorwaarden of takken zijn uitgevoerd.
- [ ] Er staan geen onverklaarde rode JavaScript-foutmeldingen in de Console.
- [ ] Ik heb alle drie de skills vergeleken.
- [ ] Ik heb een winroute en een verliesroute getest.
- [ ] Ik heb gecontroleerd dat herhalen geen nieuwe beloningen geeft.
- [ ] Opnieuw starten geeft een volledig nieuwe speltoestand.

**Leg één test in je eigen woorden uit:**

Mijn testnummer: …

De waarden vóór de actie waren: …

De voorwaarde was: …

Deze werd `true` / `false`, omdat: …

Daarom werd deze tak uitgevoerd: …

De zichtbare uitkomst was: …

**Nog gevonden fouten en wat ik heb aangepast:**

…

Terug naar de [lesuitleg](./README.md) of het [AI-promptlog](./AI-PROMPT-LOG.md).
