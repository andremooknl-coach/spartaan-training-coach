# V0.14.1 – opstartcorrectie

Vervang uitsluitend de bestaande regel `function doGet(){...}` (regel 6 in V0.14) door de volledige inhoud van `STARTUP_PATCH.gs`. Laat de rest van Code.gs en de scriptproperty BETA_SHEET_ID ongemoeid. Sla op, voer `testBetaConnection` uit in de editor en controleer de log. Werk daarna de bestaande web-app-implementatie bij via Implementeren → Implementaties beheren → potlood → Nieuwe versie → Implementeren. De /exec-URL blijft gelijk. Test eerst eventueel via /dev. 

De patch combineert de drie scripts, vermijdt de globale namen history en status, en toont een diagnostische fout bij opstarten. De exacte oorzaak op de daadwerkelijke Google-host is nog niet vastgesteld. Geen wijzigingen aan gegevens, vrijgavefilter of productie.
