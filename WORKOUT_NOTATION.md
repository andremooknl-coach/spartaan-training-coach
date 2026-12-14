# Workoutnotatie V0.12

Kolom `Workout (Intervals.icu)` in Trainingsopbouw en Oefeningenbibliotheek. De sessiekolom is leidend; bibliotheek wordt nooit automatisch toegepast.

Gebruik regels `- Omschrijving (RPE 6-7) 2m 90-95%` of `- Omschrijving (RPE 6-7) 2m freeride`. FTP-target alleen wanneer expliciet voorgeschreven. ASCII-koppelteken voor Intervals.icu. Optioneel `90rpm` of `85-95rpm`. Tijd in h/m/s. Herhalingen: `Serie 1 3x` met stappen op volgende regels, lege regel tussen groepen. Geen geneste repeats, afstand, HR, ramp, absolute wattage of timed prompts in deze eerste parser. Ongeldige regels blokkeren de volledige grafiek; geen gedeeltelijke interpretatie.

RPE is cue-tekst in de vorm `(RPE 6-7)`, geen native target in deze subset. Freeride is geen wattagevoorschrift. Totale duur mag niet groter zijn dan het sessieblok. Niet-gespecificeerde bloktijd blijft buiten de grafiek. De parser berekent de stappen en controleert ze lokaal; API V0.5 geeft het workoutveld door. Dezelfde tekst kan in de Intervals.icu builder worden geplakt; echte import nog te valideren.

Voorbeeld:

```
Serie 1 3x
- Onder drempel (RPE 6-7) 2m freeride
- Boven drempel (RPE 8-9) 1m freeride

- Serieherstel (RPE 2-3) 5m freeride

Serie 2 3x
- Onder drempel (RPE 6-7) 2m freeride
- Boven drempel (RPE 8-9) 1m freeride
```

23 min reeks binnen 30 min blok; 7 min niet gespecificeerd. Het nieuwe veld gaat voor legacy intervalvelden en bepaalt de samenvatting van inspanning en herstel; herstelstappen beginnen met Herstel, Serieherstel of Recovery. Oorspronkelijke coachesinstructie blijft zichtbaar.

## Productie
V0.12 gebruikt de bestaande live API V0.5; oude gegevens zonder workoutnotatie blijven ondersteund. De afzonderlijke bèta is behouden.

## Bèta testen
Download `beta-preview.html`, open het lokaal en laad via Bestand laden de afzonderlijke V0.12 JSON-momentopname (beta: true). Geen productie-API of PWA-registratie.
