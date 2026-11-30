# Zasady projektu — organizator (strona wycieczki)

**Zakres: wszystkie poniższe zasady dotyczą wyłącznie brancha `Wycieczki`.** Na innych branchach (np. `main`) ich nie stosuj — bez automatycznych commitów i pushy.

- **Po każdej zmianie od razu publikuj na GitHubie** (tylko branch `Wycieczki`): commit (tytuł po angielsku, tryb rozkazujący) + `git push origin Wycieczki`.
- Po pushu odczekaj ~80 s (przebudowa GitHub Pages) i zweryfikuj, że zmiana jest live: https://milew-ai.github.io/organizator/Jukatan/ — użyj `?v=<commit>` jako cache-buster.
- Brancha `Wycieczki` **nigdy** nie scalaj z `main`.
- Treść strony po polsku; w liczbach dziesiętnych przecinek.
- Kupione bilety, daty i godziny przejazdów są sztywne — nie proponuj ich zmian.
- Zdjęcia: hotlinki z Wikimedia Commons (dozwolone rozmiary miniatur, np. 500px; nie 640px).

## Środowisko: agent zdalny, użytkownik na miejscu

- **Agent działa z Polski (zdalnie), użytkownik jest na trasie w Meksyku/Gwatemali (UTC−6).** „Dziś”, „jutro”, „teraz”, „o której” w poleceniach użytkownika oznaczają **jego czas lokalny**, nie datę systemową agenta.
- **Datę systemową traktuj jako podpowiedź, nie jako prawdę.** Jeśli użytkownik poda dzień i godzinę (np. „jutro jest 30 listopada, teraz 19:10”), to jest nadrzędne — nie poprawiaj tego i nie przeliczaj na czas Polski.
- **Przed każdą zmianą sprawdź spójność:** dzień tygodnia ↔ data ↔ etap podróży (plan w `index.html`, `czasowka.html`, `kronika.html`). Jeśli coś się nie zgadza — pytaj, nie zgaduj.
- **Godziny w treści strony podawaj w czasie lokalnym miejsca** (Meksyk i Gwatemala: UTC−6). Nie dopisuj „czasu polskiego” do planów dnia.
