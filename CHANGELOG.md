# V0.14 Live opleidingsbèta
- Afzonderlijke owner-only Apps Script-webapp met live bronbladlezing, lokale cache en automatische vernieuwing.
- Serverzijdige vrijgavecontrole op status, versie en besluitdatum; interne feedback niet geleverd; praktijkstatus apart.
- Geen centrale schrijf- of goedkeuringsfunctie. Implementatie door eigenaar nog vereist.

# Spartaan Training Coach

## V0.13.1 Opleiding — Android import
- Verwijder accept-filter van beide bestandsinputs; inhoudsvalidatie blijft actief.
- FileReader fallback, herselectie van hetzelfde bestand, expliciete foutmelding en alternatieve plakinvoer (CSV/TSV/JSON).

## V0.13 Opleiding — afzonderlijke bèta
- Wieleropleiding, Mijn ontwikkeling, leerdoelen bij trainingen en oefeningen, dekking en trainerselectie.
- Concepttraining samenstellen: oefening toevoegen, duur en volgorde wijzigen, lokaal bewaren, JSON-/tekstexport. Trainingsdekking en terugverwijzing van leerdoel naar trainingsdag.
- Lokale zelfevaluatie per leerdoel-ID en JSON-backup; onbekende waarden tellen niet mee.
- Privé CSV-snapshot, geen productie-API of serviceworker; geen privédata in repository.
- Koppelingen en oefenconcepten zijn voorstellen; live Apps Script en browseracceptatie nog niet afgerond.

## V0.12.1 — app-updates
- Bestaande wachtende serviceworker direct activeren bij een nieuwe start, zolang de gebruiker nog niet actief is. Een later gevonden update kan met dezelfde vernieuwingsknop worden geactiveerd; geen automatische onderbreking tijdens gebruik door deze tab.
- Zichtbare versie, updatebevestiging na herladen, automatische bestaande gegevenssynchronisatie na start. Nieuwe cacheversie met verse shell-resources. Persoonlijke opslag en manifest ongewijzigd.
- Eerste overgang vanaf V0.12 kan nog de oude updateknop vereisen.

## V0.12 Intervals-notatie — productie
- API V0.5 live gecontroleerd: 53 agenda-items, 168 trainingsonderdelen en 104 bibliotheekoefeningen; 33 sessiereeksen en 18 bibliotheekreeksen.
- Intervals.icu-gebaseerde tijdnotatie, RPE per fase, grafieken, duurcontrole, persoonlijke wattages bij expliciete FTP-doelen en verbeterde RPE-kleuren.
- Home-balk toont RPE-bereik zonder afgesneden labels. Nieuwe cacheversie; bestaande API, opslag, manifest en automatische synchronisatie behouden.
- Bèta blijft afzonderlijk; nog geen volledige browsertest of importtest in Intervals.icu.

## V0.11 Intensiteit — 14 december 2026
- Productiepromotie na activatie van API V0.4: gescheiden RPE, herstel na elke of tussen herhalingen, verbeterde instructies en basisintensiteit in de bibliotheek.
- Productie-API, lokale opslag, manifest, PWA-scope en live synchronisatie behouden. De afzonderlijke redactionele bètaplanner is niet overgezet; conceptadviezen blijven privé.
- Live HTTP 200, API-schema 0.4, 53 agenda-items, 168 onderdelen, 104 oefeningen; productiekandidaat controleert de live data, intervalduur en publieke veldselectie. Fysieke PWA-installatie en volledige browsertest blijven te controleren.

## V0.10 Premium Experience — 14 december 2026
- Productierelease na functionele en visuele acceptatie door André. Alleen releaseaanduidingen en de cacheversie zijn aangepast ten opzichte van de goedgekeurde bèta.
- Compactere header en eerstvolgende training, met duidelijke datum, duur, aanvang en aantal onderdelen.
- Visuele trainingsweek op Home en Weekplanning, kalenderlabels T/W/×, dagselectie, Vandaag en Wis filters.
- Trainingsopbouw eerder zichtbaar, veiligheids- en organisatie-instructies direct bereikbaar, uitgebreide doelen, RPE-hulp en delen daaronder. Alle niveauvarianten en bestaande compact/uitgebreid-werking behouden.
- Persoonlijke profielkaart, themakleurvoorbeelden en installatie-uitleg in de app.
- Inline deel-/kopieerfeedback en herstel van focus bij synchronisatie. Geen nieuwe externe afhankelijkheden.
- API, trainingsberekeningen, lokale gegevenssleutels, manifest en serviceworker-scope behouden; cacheversie verhoogd.
- 50 bestaande frontendcontroles, 14 backend-mockcontroles en 168 browsercombinaties met testgegevens; workflows voor rolwisseling, kalender en zoekfilters gecontroleerd. De live API, installatie en fysieke telefoons blijven acceptatiepunten.

## V0.9 Premium Beta
Design tokens, vier thema's, visuele hiërarchie, contrast, grotere bediening, rustige animatie.

## V0.8
RPE, FTP, intervalgrafieken, historie, bibliotheek, feedback, PWA.
