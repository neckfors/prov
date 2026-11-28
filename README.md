# prov

Övningsfrågor inför prov. Klicka på en fråga för att se svaret.

Sidan finns på https://neckfors.github.io/prov/

## Prov

- [Historia: Vikingatiden](vikingatiden/index.html) (Puls SO, s. 74-97)
- [Biologi: Mat, motion och människa](mat-motion-och-manniska/index.html) (Helios elevbok kap. 2, s. 32-49). Även som [Android-app](https://github.com/neckfors/prov/releases/tag/mat-motion-v1.0): ladda ner APK-filen, öppna den på telefonen eller plattan och tillåt installationen. Appen fungerar utan internet.

## Lägga till ett nytt prov

1. Skapa en mapp, till exempel `geografi/`, med en `index.html`.
2. Lägg en länk till den i `index.html` i roten och i listan ovan.

## För AI och medarbetare

Reglerna för innehållet (sidhänvisningar, egna svar som måste märkas, nivå för årskurs 4 och mer) står i [CLAUDE.md](CLAUDE.md).

## Android-appen

Mappen `android/` visar `mat-motion-och-manniska/index.html` i en app. Bygg med `./gradlew assembleRelease` i `android/`. Höj `versionCode` före en ny release och bygg på samma dator, så att signeringen blir densamma.
