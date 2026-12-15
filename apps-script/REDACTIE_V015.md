# V0.15.0 – opleidingsredactie en kenniskaarten

**Alleen privébèta:** behoud implementatie-instelling Alleen ikzelf. De trainer/renner-schakelaar is geen echte toegangsbeveiliging.

1. Vervang in het bestaande Apps Script-project zowel Code.gs als Index.html. Houd BETA_SHEET_ID ongewijzigd.
2. Sla beide bestanden op. Voer testBetaConnection en testBetaHtml uit.
3. Werk de bestaande implementatie bij naar een nieuwe versie. De /exec-URL blijft gelijk.
4. Open Trainer → Opleiding → zoek 'Positie na een bocht bij wind'. De kaart toont een schematische illustratie en coachingsaanwijzingen. In de rennerweergave zijn alleen expliciet vrijgegeven kenniskaarten zichtbaar; de huidige conceptkaarten zijn nog niet vrijgegeven.

De nieuwe server publiceert uitsluitend oefenconcepten met de goedgekeurde versie, besluitdatum en een volledige set expliciete primaire en secundaire relaties, inclusief minstens één primaire. Er worden nooit automatisch primaire leerdoelen toegevoegd. De dertien concepten blijven intern. De backend leest het nieuwe tabblad OPL_Kenniskaarten. Bronreview en praktische validatie zijn niet vervangen door technische tests. Productie blijft ongewijzigd.

De werkende V0.14.3-transportconstructie blijft intact: aparte backend en HTML, ASCII-gecodeerde frontend in korte regels. Leesbare uitbreidingen staan in js/education.js en css/education.css.
