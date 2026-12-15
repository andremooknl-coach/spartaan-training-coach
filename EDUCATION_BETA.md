# Spartaan V0.14 — live opleidingsbèta
Een afzonderlijke Apps Script-webapp. Geen wijziging van productie en geen wijzigingen aan Drive-deling. De app leest de bronbladen bij openen, vernieuwen en periodiek; OPL_AppExport is niet nodig.

1. Open https://script.google.com/ en maak een **nieuw zelfstandig project**, niet het bestaande productieproject.
2. Open `apps-script/Code.gs` in deze branch, kopieer de volledige inhoud en vervang de standaardcode in het nieuwe Apps Script-project.
3. Projectinstellingen → Scriptproperties → voeg `BETA_SHEET_ID` toe met de ID van de bestaande private bètaplanner (deel tussen /d/ en /edit in de URL). Sla op.
4. Implementeren → Nieuwe implementatie → Web-app. Uitvoeren als: **Ikzelf**. Toegang: **Alleen ikzelf**. Geef de gevraagde toegang tot Sheets.
5. Open de getoonde /exec-URL. De status moet Live Google Sheets vermelden. Er is geen CSV nodig. Bij een volgende codewijziging een nieuwe versie van deze afzonderlijke implementatie maken.

De server heeft geen schrijf- of reviewactie. Alleen oefeningen met Status = Vrijgegeven, Versie = Vrijgegeven versie (positief geheel getal) en niet-lege Besluitdatum worden toegevoegd aan de bibliotheek. Interne feedback wordt nooit geleverd. Status Gereed voor praktijktest blijft intern; praktijkstatus is afzonderlijk. Verhoog bij wijzigingen de versie en zet terug op Aanpassen. Google Sheet-rechten bepalen wie kan redigeren; de trainerknop is geen autorisatie. De twaalf bestaande concepten zijn nog niet vrijgegeven. Lokale concepttrainingen kunnen worden samengesteld en geëxporteerd zonder serverwrites. De lokale importpreview is uitsluitend een fallback, geen live verbinding.

Servermapping getest met de echte tabbladen, inclusief afwijzing van onvrijgegeven en gewijzigde versies. Google Apps Script-deployment en fysieke browsertest moeten nog gebeuren door de eigenaar.

---
# V0.13 Opleiding — bèta

Download `beta-preview.html` via Raw en open lokaal in je browser. In de privé Google Sheet: OPL_AppExport > Bestand > Downloaden > CSV (huidige tab). Importeer de CSV. De momentopname bevat planning, oefeningen, leerdoelen, relaties, leerlijnen en concepten. Na inhoudelijke wijzigingen moet de exporttab worden vernieuwd. De productie-API blijft ongemoeid; geen privégegevens in de openbare repository.

Persoonlijke beoordelingen en doelen blijven lokaal; exporteer JSON als backup. Browseropslag bij lokaal HTML kan per browser verschillen. De samensteller toont matches, schrijft geen trainingen naar de Sheet. Groepsgrootte, duur en locatie worden alleen voor concepten gefilterd. Geen praktijktest of volledige browseracceptatie. De volgende stap is afgeschermde live datakoppeling en aparte bètapublicatie.

Trainer: selecteer leerdoelen, open Samenstellen, voeg bestaande oefeningen en/of ongeteste concepten toe. Vul zelf de minuten van bestaande oefeningen in, wijzig volgorde en exporteer een JSON-concept of leesbaar draaiboek. Dit schrijft niets terug naar Google Sheets. Trainingsdekking telt specifieke primaire leerdoelen; de expliciete status bepaalt of een training uitgevoerd is.


## V0.13.1 Android-import
De bestandskiezer heeft geen accept-filter meer: Android kan CSV onder verschillende MIME-types aanbieden. Validatie gebeurt op de inhoud. Gebruik het bestand uit Downloads; bij problemen is er een plakoptie voor CSV, JSON of de twee exportkolommen (tabgescheiden). Ook persoonlijke JSON-import gebruikt de onbeperkte bestandskiezer. FileReader is een terugvaloptie. De fysieke Android-test blijft noodzakelijk.
