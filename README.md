# prov

Övningsfrågor inför prov. Klicka på en fråga för att se svaret.

Sidan finns på https://neckfors.github.io/prov/

## Prov

- [Historia: Vikingatiden](vikingatiden/index.html) (Puls SO, s. 74-97). Även som [Android-app](https://github.com/neckfors/prov/releases/download/viking-v1.0/vikingatiden-1.0.apk).
- [Biologi: Mat, motion och människa](mat-motion-och-manniska/index.html) (Helios elevbok kap. 2, s. 32-49). Även som [Android-app](https://github.com/neckfors/prov/releases/download/mat-motion-v1.0/mat-och-motion-1.0.apk).
- [Kemi: Råvaror och hållbar design](ravaror-och-hallbar-design/index.html) (elevboken s. 56-77 och häftet; gula rutor är Claudes svar). Även som [Android-app](https://github.com/neckfors/prov/releases/download/ravaror-v1.0/ravaror-1.0.apk).

Apparna kan också laddas ner från startsidan. Öppna APK-filen på telefonen eller plattan och tillåt installationen. Apparna fungerar utan internet.

## Nytt format (under test)

På [visa/](https://neckfors.github.io/prov/visa/) visas Vikingatiden och Mat, motion och människa med en gemensam sida. Proven ligger som ren text i `prov-data/`, se [FORMAT.md](FORMAT.md).

## Lägga till ett nytt prov

1. Skapa en mapp, till exempel `geografi/`, med en `index.html`.
2. Lägg en länk till den i `index.html` i roten och i listan ovan.

## För AI och medarbetare

Reglerna för innehållet (sidhänvisningar, egna svar som måste märkas, nivå för årskurs 4 och mer) står i [CLAUDE.md](CLAUDE.md).

## Android-apparna

Mappen `android/` bygger en app per prov (en så kallad flavor för varje) som visar provets `index.html`. Bygg med `./gradlew assembleRelease` i `android/`. Höj `versionCode` före en ny release och bygg på samma dator, så att signeringen blir densamma. Lägg APK-filen i en release och uppdatera länken i `index.html` och här.
