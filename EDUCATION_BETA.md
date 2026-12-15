# V0.13 Opleiding — bèta

Download `beta-preview.html` via Raw en open lokaal in je browser. In de privé Google Sheet: OPL_AppExport > Bestand > Downloaden > CSV (huidige tab). Importeer de CSV. De momentopname bevat planning, oefeningen, leerdoelen, relaties, leerlijnen en concepten. Na inhoudelijke wijzigingen moet de exporttab worden vernieuwd. De productie-API blijft ongemoeid; geen privégegevens in de openbare repository.

Persoonlijke beoordelingen en doelen blijven lokaal; exporteer JSON als backup. Browseropslag bij lokaal HTML kan per browser verschillen. De samensteller toont matches, schrijft geen trainingen naar de Sheet. Groepsgrootte, duur en locatie worden alleen voor concepten gefilterd. Geen praktijktest of volledige browseracceptatie. De volgende stap is afgeschermde live datakoppeling en aparte bètapublicatie.

Trainer: selecteer leerdoelen, open Samenstellen, voeg bestaande oefeningen en/of ongeteste concepten toe. Vul zelf de minuten van bestaande oefeningen in, wijzig volgorde en exporteer een JSON-concept of leesbaar draaiboek. Dit schrijft niets terug naar Google Sheets. Trainingsdekking telt specifieke primaire leerdoelen; de expliciete status bepaalt of een training uitgevoerd is.


## V0.13.1 Android-import
De bestandskiezer heeft geen accept-filter meer: Android kan CSV onder verschillende MIME-types aanbieden. Validatie gebeurt op de inhoud. Gebruik het bestand uit Downloads; bij problemen is er een plakoptie voor CSV, JSON of de twee exportkolommen (tabgescheiden). Ook persoonlijke JSON-import gebruikt de onbeperkte bestandskiezer. FileReader is een terugvaloptie. De fysieke Android-test blijft noodzakelijk.
