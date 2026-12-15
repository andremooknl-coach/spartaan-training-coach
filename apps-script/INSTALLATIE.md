# Spartaan V0.14 — live opleidingsbèta
Een afzonderlijke Apps Script-webapp. Geen wijziging van productie en geen wijzigingen aan Drive-deling. De app leest de bronbladen bij openen, vernieuwen en periodiek; OPL_AppExport is niet nodig.

1. Open https://script.google.com/ en maak een **nieuw zelfstandig project**, niet het bestaande productieproject.
2. Open `apps-script/Code.gs` in deze branch, kopieer de volledige inhoud en vervang de standaardcode in het nieuwe Apps Script-project.
3. Projectinstellingen → Scriptproperties → voeg `BETA_SHEET_ID` toe met de ID van de bestaande private bètaplanner (deel tussen /d/ en /edit in de URL). Sla op.
4. Implementeren → Nieuwe implementatie → Web-app. Uitvoeren als: **Ikzelf**. Toegang: **Alleen ikzelf**. Geef de gevraagde toegang tot Sheets.
5. Open de getoonde /exec-URL. De status moet Live Google Sheets vermelden. Er is geen CSV nodig. Bij een volgende codewijziging een nieuwe versie van deze afzonderlijke implementatie maken.

De server heeft geen schrijf- of reviewactie. Alleen oefeningen met Status = Vrijgegeven, Versie = Vrijgegeven versie (positief geheel getal) en niet-lege Besluitdatum worden toegevoegd aan de bibliotheek. Interne feedback wordt nooit geleverd. Status Gereed voor praktijktest blijft intern; praktijkstatus is afzonderlijk. Verhoog bij wijzigingen de versie en zet terug op Aanpassen. Google Sheet-rechten bepalen wie kan redigeren; de trainerknop is geen autorisatie. De twaalf bestaande concepten zijn nog niet vrijgegeven. Lokale concepttrainingen kunnen worden samengesteld en geëxporteerd zonder serverwrites. De lokale importpreview is uitsluitend een fallback, geen live verbinding.

Servermapping getest met de echte tabbladen, inclusief afwijzing van onvrijgegeven en gewijzigde versies. Google Apps Script-deployment en fysieke browsertest moeten nog gebeuren door de eigenaar.
