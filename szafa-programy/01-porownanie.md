# Porównanie 16 rozwiązań

[Start](README.md) · [Źródła](08-zrodla.md)

Oceniam przydatność do wykonania jednej szafy w domu. Pierwszeństwo mają narzędzia, które pozwalają poprawiać projekt, przenieść wymiary do warsztatu i uzyskać plan cięcia bez opłat. W każdym wierszu zestaw programu i dodatku liczę jako jedno rozwiązanie. Określenie „0 zł” odnosi się do oprogramowania w opisanym zakresie.

## Projektowanie na komputerze

| Rozwiązanie | Środowisko | Od projektu do rozkroju | Najważniejszy warunek |
|---|---|---|---|
| [WoodSketch](02-woodsketch.md) | Windows, macOS, Linux | Szablon korpusu, 3D, lista CSV, diagramy cięć, karty części | 0 zł, otwarty kod. Nie potwierdziłem automatycznego rozliczenia obrzeży ABS. |
| [FreeCAD + Woodworking](03-programy-instalowane.md#freecad-z-dodatkiem-woodworking) | Windows, macOS, Linux dla FreeCAD | Własny model, otwory, zestawienie CSV, JSON i Markdown. Do rozkroju proponuję osobny program. | 0 zł. Sprawdź zgodność dodatku i wersji FreeCAD. |
| [SketchUp + OpenCutList](03-programy-instalowane.md#sketchup-z-opencutlist) | Windows, macOS | Model z komponentów, listy, diagramy, etykiety, koszt | Wtyczka bezpłatna. Obecny SketchUp Free w przeglądarce jej nie obsługuje. |
| [Meblarz 3D](03-programy-instalowane.md#meblarz-3d) | Aplikacja instalowana, PL | Parametry mebli, biblioteki, raporty i eksport do rozkroju | Wersja darmowa ogranicza raport i eksport do 10 sztuk. |
| [PRO100 + Nowy Rozkrój](03-programy-instalowane.md#pro100-i-nowy-rozkrój) | Windows, PL | Projektowanie, zestawienia i rozkrój z obsługą odpadów w pełnym zestawie | Demo projektanta blokuje zapis i eksport. Demo rozkroju zmienia wymiary. |
| [PolyBoard + OptiCut](03-programy-instalowane.md#polyboard-i-opticut) | Windows | Parametryczny model mebla i oddzielny optymalizator | Darmowe wersje ograniczają dokumentację wykonawczą. |
| [Sevroll Compositor](03-programy-instalowane.md#sevroll-compositor) | Program do pobrania, PL | Dobór systemu frontów, wypełnień, zestawienie elementów | Bezpłatne uzupełnienie projektu korpusu w systemach Sevroll. |

## Projektowanie w przeglądarce

| Rozwiązanie | Interfejs lub dokumentacja | Co otrzymasz | Koszt i ograniczenia |
|---|---|---|---|
| [Tulzoo Cabinet Designer](04-projektowanie-online.md#tulzoo-cabinet-designer) | Próba po angielsku | Szafa 3D, części z obrzeżami, układ arkuszy, CSV, PDF, projekt JSON | 0 zł. W próbie bez konta. Ograniczony wybór typów pleców w kreatorze. |
| [Carcassist](04-projektowanie-online.md#carcassist) | DE, EN | Podziały, otwory, okucia, rozkrój z kolejnością, CSV, JSON, DXF, STEP | 0 zł. W próbie bez konta. Uwaga na wymiary po odjęciu okleiny. |
| [e-meble](04-projektowanie-online.md#e-meble) | PL | Kreator 3D, rozkrój, materiały i oklejanie, konfigurowalny CSV | Projektowanie bezpłatne. Pobranie listy kosztuje kredyty. |
| [GoEstima](04-projektowanie-online.md#goestima) | PL | Projektowanie 2D i 3D, rozkrój, wyceny, karty nawiertów | Plan FREE bezterminowy, z limitami modułów. Zakres eksportu do sprawdzenia na koncie. |

## Sam rozkrój z listy formatek

| Rozwiązanie | Środowisko | Mocna strona | Bezpłatny zakres |
|---|---|---|---|
| [MaxCut Community](05-rozkroj.md#maxcut-community) | Windows | Rozkrój wielu części, ustawienia materiałów i raporty | Bez limitu części na projekt. Limity funkcji specjalnych i warunki użycia komercyjnego. |
| [OPTIMIK FREE](05-rozkroj.md#optimik-free) | Windows | Małe zestawy wprowadzane ręcznie, magazyn materiału | Do 30 sztuk na plan, użytek niekomercyjny. |
| [Freecut 2.0](05-rozkroj.md#freecut-20) | Głównie Linux | Otwarty kod, CSV, cięcia przelotowe i PDF | 0 zł. Przygotuj się na kompilację i weryfikację wersji. |
| [CutList Optimizer](05-rozkroj.md#cutlist-optimizer) | Przeglądarka, Android | Przenoszenie list i korzystanie z telefonu | Tabela planów wskazuje 5 obliczeń dziennie i 5 zapisanych pozycji. |
| [CutList Optimization](05-rozkroj.md#cutlist-optimization) | Przeglądarka, PL | Numerowane cięcia, okleina, podgląd odpadu | Pierwsze 5 obliczeń bez konta. Darmowe konto zwiększa limit. |

## Co odróżnia trzy główne propozycje

| Kryterium | Tulzoo | WoodSketch | Carcassist |
|---|---|---|---|
| Punkt wyjścia | Gotowa szafa z drążkiem i półkami do konfiguracji | Szablon korpusu albo model z pojedynczych części | Korpus podzielony na niezależne pola |
| Zmiana projektu | Zmiana grubości przeliczyła wymiary części w próbie | Panel `Sizes` przebudowuje element z szablonu | Zależności korpusu, połączeń, przegród i pleców |
| Rzaz i kierunek słojów | Tak | Tak | Tak, również ciągłość dekoru wybranych frontów |
| Obrzeża | Widoczne w tabeli, różne grubości | Ewidencję ABS proponuję prowadzić osobno | Jawne ustawienie odejmowania grubości, potrzebna kontrola wyniku |
| Wymiana danych | JSON do edycji, CSV i PDF do przekazania | `.woodsketch` do edycji, CSV oraz wydruki | JSON do edycji, CSV, DXF, STEP i wydruk |
| Moja ocena trudności | Najłatwiejszy start dla typowej szafy | Średnia, więcej pracy z geometrią | Średnia, więcej ustawień technologicznych |

Ocena trudności jest jakościowa. Nie mierzyłem czasu pracy ani wydajności algorytmów. Nieustalona funkcja może istnieć w innej wersji. [Próba liczbowa](06-proba-szafy.md) pozwoli sprawdzić wybrany program przed wpisaniem własnych wymiarów.
