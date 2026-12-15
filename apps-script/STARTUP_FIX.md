# V0.14.3 – gescheiden Apps Script bestanden

Gebruik in het bestaande **Spartaan App Beta** project twee bestanden:

1. Vervang de volledige inhoud van Code.gs door apps-script/Code.gs.
2. Klik op + naast Bestanden, kies HTML, noem het bestand Index (Apps Script voegt .html toe). Vervang de standaardinhoud door apps-script/Index.html.
3. Opslaan. BETA_SHEET_ID blijft onveranderd.
4. Voer testBetaConnection en testBetaHtml afzonderlijk uit.
5. Testimplementatie (/dev), daarna bestaande implementatie bijwerken naar Nieuwe versie (/exec blijft gelijk).

De backend is gescheiden van HTML/CSS/JavaScript. De gegenereerde JS-payload is ASCII/base64 in korte regels om transportproblemen met inline JavaScript te beperken. Leesbare bronbestanden blijven in js/ en css/. De servermapping en vrijgavefilter zijn ongewijzigd. De werkelijke oorzaak van de eerdere syntaxfout binnen de Google-host is nog niet bewezen; daadwerkelijke browsertest blijft nodig. Geen productie- of spreadsheetwijzigingen.
