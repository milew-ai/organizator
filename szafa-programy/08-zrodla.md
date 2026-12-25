# Źródła i zakres weryfikacji

[Start](README.md) · [Porównanie](01-porownanie.md)

Stan na **25 grudnia 2026 r.** Linki prowadzą do publicznych stron autorów, dokumentacji lub repozytoriów. Przy kolejnych aktualizacjach sprawdź przede wszystkim warunki bezpłatnych wersji i dostęp do eksportu. Wersja programu i dostępne plany mogą się zmienić.

## Co sprawdziłem bezpośrednio

| Aplikacja | Przeprowadzona próba | Granica weryfikacji |
|---|---|---|
| [Tulzoo](https://tulzoo.com/cabinet-designer/) | Zmiana grubości korpusu w szafie przykładowej, odczyt tabeli i rozkroju, pobranie CSV i PDF bez konta | Zdarzenia pobrania w przeglądarce. Tabelę w opracowaniu przepisałem z widoku aplikacji. Bez audytu zawartości pobranych plików. |
| [Carcassist](https://carcassist.com/app) | Zmiana ustawienia odliczenia obrzeża, porównanie czterech elementów w dwóch widokach, podgląd kolejności cięć i pobranie CSV | Wynik dotyczy wbudowanego przykładu i ustawień z [opisu próby](04-projektowanie-online.md#carcassist). Nie badano kodu ani danych CNC. |
| [Kontrola obliczeń](06-proba-szafy.md) | Niezależne przeliczenie wymiarów i powierzchni oraz sprawdzenie rozmieszczenia w pasach | Wyłącznie geometria prostokątów dla podanych założeń. Bez fizycznego cięcia i prób montażu. |

Pozostałe pozycje porównałem na podstawie materiałów producentów i autorów. Nie instalowałem aplikacji desktopowych. Kryterium rekomendacji jest przydatność dla osoby prywatnej, która chce przygotować jedną szafę. Brak oceny eksportu oznacza, że nie potwierdziłem go na danym poziomie licencji. Nie zakładam automatycznej zgodności formatów CSV różnych dostawców.

## Projektowanie i dokumentacja

| Narzędzie | Źródła | Sprawdzany zakres |
|---|---|---|
| WoodSketch | [Strona](https://woodsketch.net/) · [Kod](https://github.com/FMastro/woodsketch) · [Wydania](https://github.com/FMastro/woodsketch/releases) · [Pierwszy projekt](https://woodsketch.net/help/first-project.html) · [Szablony](https://woodsketch.net/help/reference/templates.html) | Systemy, tryb offline, połączenia, arkusze, rzaz, diagramy i CSV |
| FreeCAD + Woodworking | [FreeCAD](https://www.freecad.org/download/) · [Dodatek](https://github.com/dprojects/Woodworking) · [Przykłady](https://github.com/dprojects/Woodworking/blob/master/Examples/Parametric/README.md) | Parametryzacja, instalacja, model szafy, generowanie i eksport zestawienia |
| SketchUp | [Free](https://help.sketchup.com/en/admin/sketchup-free) · [Pro](https://www.sketchup.com/en/plans-and-pricing/sketchup-pro) · [Wymagania](https://help.sketchup.com/en/sketchup-requirements-compatibility-considerations) | Dostępność wersji komputerowej i webowej |
| OpenCutList | [Projekt](https://www.opencutlist.org/en) · [Instalacja](https://docs.opencutlist.org/getting-started/installing) · [Lista](https://docs.opencutlist.org/features/parts) · [Diagramy](https://docs.opencutlist.org/features/parts/parts-list/cutting-diagrams) | Zgodność z wersjami SketchUp, widoczne komponenty, sposób cięcia |
| Meblarz 3D | [Edycje](https://meblarz3d.eu/) · [Pomoc](https://meblarz3d.eu/pomoc/) | Ograniczenia raportów i dokumentacji w wersji bezpłatnej |
| PRO100 + Nowy Rozkrój | [PRO100](https://www.ecru.pl/en/possibilities) · [Rozkrój](https://www.ecru.pl/pl/nowy-rozkroj) · [Demo](https://www.ecru.pl/pl/dnd2/cty/wersje-demo) | Współpraca programów, raporty i zmiany wymiarów w demonstracji |
| PolyBoard + OptiCut | [Wersje](https://wooddesigner.org/help-centre/difference-free-paid-versions-software/) · [Wymagania](https://wooddesigner.org/help-centre/software-system-requirements/) | System operacyjny i ograniczenia danych wykonawczych |
| Sevroll | [Programy producenta](https://sevroll.com/pl/baza-wiedzy/programy/) | Zakres konfiguratora fasad Compositor |
| Tulzoo | [Projektant i FAQ](https://tulzoo.com/cabinet-designer/) · [Warunki](https://tulzoo.com/furniture-design/) | Rozmiary, plecy, usłojenie, pliki i ceny |
| Carcassist | [Funkcje](https://carcassist.com/en/features) · [Rozkrój](https://carcassist.com/wiki/en/12-cut-list.html) · [Obrzeża](https://carcassist.com/wiki/03-material-kanten.html) | Odliczanie obrzeży, rozkrój, ciągłość słojów, koszty, wiercenia i DXF |
| e-meble | [Opis i FAQ](https://www.e-meble.com/) | Kredyty za eksport, 24 godziny na powtórzenie, CSV, DXF |
| GoEstima | [Funkcje](https://goestima.pl/program-do-wyceny-mebli-funkcjonalnosci) · [Cennik](https://goestima.pl/premium) | Zakres modułów i limity FREE. Szczegóły funkcji także z indeksowanego opisu strony. |

## Optymalizacja i zamówienie

| Narzędzie | Źródła | Sprawdzany zakres |
|---|---|---|
| MaxCut | [Funkcje](https://maxcutsoftware.com/features/) · [System](https://knowledge.maxcutsoftware.com/help/what-are-the-system-requirements-for-maxcut) · [Historia wydań](https://knowledge.maxcutsoftware.com/help/maxcut-release-history) | Limity Community, Windows i import |
| OPTIMIK | [Edycje](https://www.optimik.com/versions.html) · [Pobieranie](https://www.optimik.com/download.html) | Sztuki na plan, użytek prywatny, import tekstowy |
| Freecut | [README projektu](https://github.com/geri1701/freecut) | Funkcje linii 2.0, status systemów i ograniczenia importu |
| CutList Optimizer | [Aplikacja](https://www.cutlistoptimizer.com/) · [Plany](https://www.cutlistoptimizer.com/?action=signUp) · [Google Play](https://play.google.com/store/apps/details?id=com.cutlistoptimizer) | Liczby z indeksowanej tabeli planów. Funkcje mobilne według opisu wydawcy. |
| CutList Optimization | [Kalkulator](https://cutlistoptimization.com/pl/calculators/cut-list-optimizer/) · [Plany](https://cutlistoptimization.com/pl/) | Obliczenia bez konta, eksport i kolejność cięć |
| Kobax | [Przykładowy formularz PDF](https://www.kobax.pl/userdata/public/assets/pliki-do-pobrania/formularz_zamowienia_na_ciecie_i_oklejanie_2020v1.pdf) | Przykład zapisu wymiaru gotowego i kierunku słojów. To konwencja jednego dostawcy. |
