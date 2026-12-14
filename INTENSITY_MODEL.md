# Intensiteitscontract V0.4 / V0.11 bèta

## Google Sheets
De bestaande velden RPE inspanning, RPE herstel, FTP-percentage, Inspanning (sec), Herstel (sec), Herhalingen, Series, Serieherstel (sec) en RPE serieherstel zijn optioneel. Nieuw: **Herhalingen (tussenherstel)**. Vul per reeks slechts één van de twee herhalingenvelden. Herhalingen betekent herstel na iedere inspanningsprikkel; Herhalingen (tussenherstel) betekent alleen herstel tussen prikkels. Gebruik gehele seconden en RPE 1–10 of een geordend bereik.

Voorbeeld: 2×8 min met 4 min tussenherstel → inspanning 480, herstel 240, Herhalingen leeg, Herhalingen (tussenherstel) 2. Totale reeks 1200 sec. De app tekent werk/herstel/werk.

Voorbeeld: 3 series van 6×40/20, 3 min serieherstel → werk 40, herstel 20, Herhalingen 6, Series 3, Serieherstel 180. Totale reeks 1440 sec, overige bloktijd niet gespecificeerd.

RPE advies inspanning, RPE advies herstel, Intensiteit controle en Intensiteit toelichting zijn redactionele velden en worden niet via de publieke API aangeboden. Geen automatische overname uit de bibliotheek. Geen automatische vertaling van FTP naar RPE. Over-unders bestaan uit verschillende inspanningsfasen, niet uit inspanning en herstel; voorlopig volg de sessietekst. Exacte reeksen zijn alleen toegestaan als de opgegeven blokduur toereikend is.

## Testen
Download het zelfstandige bestand `beta-preview.html` en open het lokaal (of download de branch als ZIP, pak uit en open `index.html`). Laad met Bestand laden de afzonderlijk verstrekte JSON-momentopname: `beta: true`, `schemaVersion: 1`, `apiSchemaVersion: "0.4"`. Deze testomgeving gebruikt geen productie-API en heeft geen PWA-registratie.

## Productie
V0.11 gebruikt de bestaande productie-API op schema 0.4. De bèta blijft een afzonderlijke lokale testomgeving.

## Migratie
De V0.4 Apps Script-code wordt afzonderlijk en privé geleverd. Behoud de bestaande productie-API-URL, PWA-identiteit, scope en opslag. V0.3-clients herkennen werk/herstel maar tekenen tussenherstel alleen als voorbeeldpaar doordat Herhalingen leeg blijft. De nieuwe UI kan de complete reeks na ontvangst van betweenRepetitions tekenen.
