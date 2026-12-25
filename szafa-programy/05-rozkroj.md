# Programy do rozkroju z gotowej listy

[Start](README.md) · [Porównanie](01-porownanie.md) · [Dane do próby](06-proba-szafy.md) · [Źródła](08-zrodla.md)

Te programy pomagają ułożyć części na arkuszach. Wymiary szafy, luzy i zawiasy muszą już być ustalone. Drugi optymalizator przydaje się, gdy projektant tworzy samą tabelę albo gdy chcesz niezależnie sprawdzić liczbę potrzebnych płyt.

## MaxCut Community

**Mój wybór pod Windows przy większej liczbie formatek.** W zestawieniu edycji producent nie ogranicza liczby części w projekcie. Można korzystać z optymalizacji cięć i ustawień materiałów. Dokumentacja rozróżnia import tabel od eksportu raportów.

- W edycji Community producent wskazuje limit 2 dla osobnych ustawień rzazu według materiału i taki sam dla wyrównania arkusza. Przy różnych parametrach piły dla kilku materiałów sprawdź każdy z nich oddzielnie.
- Dopasowanie przebiegu usłojenia przez kilka elementów ma limit 1. Nie należy utożsamiać tego z ograniczeniem liczby wszystkich formatek kierunkowych.
- Eksport raportów do CSV oraz wydruk etykiet mają ograniczenia. Program ma też warunki korzystania komercyjnego.

[Porównanie edycji](https://maxcutsoftware.com/features/) · [Wymagania](https://knowledge.maxcutsoftware.com/help/what-are-the-system-requirements-for-maxcut) · [Obsługa importu w historii wydań](https://knowledge.maxcutsoftware.com/help/maxcut-release-history)

## OPTIMIK FREE

**Prosty wariant dla jednej prywatnej szafy pod Windows.** Bezterminowa edycja do zastosowań niekomercyjnych pozwala umieścić do 30 sztuk w planie, utrzymywać 15 pozycji magazynowych i korzystać z 10 operacji. Przykład liczący 15 części mieści się w limicie ilościowym. W zabudowie z wieloma szufladami policz też boki, tyły i dna szuflad.

Producent wymienia import z plików tekstowych dopiero od edycji Workman. W darmowym wariancie załóż ręczne wprowadzenie wymiarów. Eksportu przemysłowego do pilarki nie uwzględniam w rekomendacji za 0 zł.

[Pobieranie](https://www.optimik.com/download.html) · [Tabela licencji i funkcji](https://www.optimik.com/versions.html)

## Freecut 2.0

**Propozycja dla użytkownika Linuksa, który akceptuje techniczną instalację.** Otwarty projekt na licencji Apache 2.0. Oferuje listy arkuszy i elementów, import CSV, kierunek wzoru, regulowany rzaz, zapis projektu, podgląd graficzny i PDF. Dla piły formatowej wybierz wariant `Guillotine`, który wymaga cięć przez cały aktualny fragment.

Wersja 2.0 jest rozwijana głównie na NixOS i Linuksie. Autor opisuje budowanie przez Cargo i zaznacza potrzebę dodatkowych testów dla Windows oraz macOS. Starsze wydanie 1.1.13 ma inną implementację. CSV w wersji 2.0 przekazuje dane elementów, a jednostki, rzaz i tryb optymalizacji należy ustawić w projekcie. Obrzeża prowadziłbym w tabeli źródłowej.

[Repozytorium i instrukcja uruchomienia](https://github.com/geri1701/freecut)

## CutList Optimizer

[cutlistoptimizer.com](https://www.cutlistoptimizer.com/) działa w przeglądarce i ma [aplikację na Androida](https://play.google.com/store/apps/details?id=com.cutlistoptimizer). Opis aplikacji wymienia rodzaje materiałów, usłojenie, oklejanie, import i eksport CSV oraz eksport PDF i grafiki. Dane mogą synchronizować się online.

[Tabela planów](https://www.cutlistoptimizer.com/?action=signUp) w odczytanej wersji podawała dla Free 5 obliczeń dziennie oraz 5 zapisanych pozycji. Funkcje premium są wydzielone. Sprawdź dostępność konkretnego eksportu w swojej wersji. Do porównania kilku wariantów lepiej przygotować dane przed pierwszym przeliczeniem.

## CutList Optimization

[cutlistoptimization.com](https://cutlistoptimization.com/pl/calculators/cut-list-optimizer/) to odrębna usługa z polskim opisem i interfejsem. Umożliwia ustawienie rzazu, materiałów, kierunku słojów i oklein. Pokazuje ponumerowane cięcia przelotowe i odpad. Lista może być zapisana w CSV lub JSON, a plan wydrukowany do PDF.

[Warunki korzystania](https://cutlistoptimization.com/pl/) mówią o pierwszych 5 obliczeniach bez konta. Darmowa rejestracja zwiększa limit dzienny. Nie przenoś tu zasad z podobnie nazwanego programu powyżej. Do szybkiego sprawdzenia kilku wymiarów po polsku wybrałbym tę stronę.

## Jak przenieść dane bez pomyłki

1. **Użyj jednej jednostki.** W pliku roboczym użyj mm. Przed importem sprawdź separator kolumn i znak dziesiętny. Opisy krawędzi przechowuj razem z identyfikatorem.
2. **Przetestuj dwie pozycje.** Przenieś jeden bok 2400 × 597 i sześć półek 571 × 587. Oczekuj siedmiu sztuk. Pierwszy wymiar półki jest krótszy od drugiego, co ujawnia automatyczne sortowanie boków.
3. **Rozdziel surowce.** Osobne grupy dla każdego zestawu grubości, dekoru oraz typu płyty. Jeśli narzędzie nie rozróżnia materiałów, uruchom osobne obliczenia.
4. **Sprawdź orientację.** Zablokuj obrót o 90° tam, gdzie zmieniłby kierunek wzoru. Dla ciągłości dekoru na frontach zweryfikuj również sąsiedztwo i kolejność.
5. **Uwzględnij technologię.** Rzaz to szerokość materiału usuniętego przez piłę. Wyrównanie brzegów zmniejsza użyteczny arkusz. Oba parametry wprowadź tylko raz. Rzazu nie dodawaj do zamawianych wymiarów.
6. **Porównaj wyniki.** Sprawdź brak pominiętych sztuk, liczbę arkuszy, długość cięć i wymiary dużych resztek. Mniejszy procent odpadu nie gwarantuje niższej faktury, jeśli usługa obejmuje koszt cięć lub płatność za całe płyty.
