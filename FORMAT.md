# Provformatet (JSON, version 1)

Ett prov är en JSON-fil i `prov-data/`. Sidan `visa/?prov=<id>` visar det. Filen får bara innehålla text, ingen HTML.

```json
{
 "format": 1,
 "id": "vikingatiden",
 "subject": "Historia",
 "title": "Vikingatiden",
 "source": "Puls SO, s. 74–97",
 "intro": "Klicka på en fråga för att se svaret. ...",
 "sections": [
  {"title": "1. Forntiden", "questions": [
   {"q": "Frågan, exakt som läraren skrev den", "a": [
    {"p": "Ett stycke text. Sidhänvisning sist (s. 74)."},
    {"list": ["En punkt (s. 76).", "**Fetstil** går också (s. 78)."]},
    {"web": "Svar från nätet.", "sources": "Wikipedia, Britannica"},
    {"own": "AI:ns eget svar eller resonemang."},
    {"missing": "Hittade inget svar. Fråga läraren."}
   ]}
  ]}
 ],
 "terms": {"title": "Begreppslistan", "items": [
  {"term": "Träl", "meaning": "Slav", "pages": "s. 76"}
 ]},
 "footer": "Text längst ner på sidan."
}
```

- `id`: små bokstäver, siffror och bindestreck.
- Sidhänvisningar skrivs i texten som `(s. 74)` eller `(Begreppslistan s. 3)` och visas i grått.
- `**ord**` blir fetstil. Annan formatering finns inte.
- `web` (blå ruta), `own` (gul ruta) och `missing` (orange ruta) märker svar som inte kommer från boken.
- `terms` kan utelämnas om provet saknar begreppslista.
- Nytt prov: lägg filen i `prov-data/` och en rad i `prov-data/index.json`.
