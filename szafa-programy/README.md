# Szafa ubraniowa od projektu do rozkroju płyt

**Do pierwszej szafy wybrałbym [Tulzoo Cabinet Designer](https://tulzoo.com/cabinet-designer/). Jeśli chcesz pracować w programie instalowanym, zacznij od [WoodSketch](https://woodsketch.net/).** W obu da się przejść od modelu do listy formatek i rozmieszczenia na płytach bez kupowania licencji.

W Tulzoo sprawdziłem na przykładowej szafie zmianę grubości korpusu, układ na czterech arkuszach oraz pobieranie CSV i PDF. WoodSketch oceniłem na podstawie instrukcji i repozytorium. Działa lokalnie na Windows, macOS i Linuksie. Przy płycie laminowanej warto w nim prowadzić osobną tabelę obrzeży.

Stan analizy na 25 grudnia 2026 r. Zakładam prywatny projekt jednej szafy z płyt prostokątnych. Wymiary w przykładach służą do porównania programów. Nie są pomiarami Twojej wnęki.

## Wybór według zadania

| Potrzebuję… | Od czego zacząć | Co sprawdzić w pierwszej kolejności |
|---|---|---|
| Prostej szafy z półkami i drążkiem | [Tulzoo](04-projektowanie-online.md#tulzoo-cabinet-designer) | W próbie domyślny korpus miał 16 mm, a front 18 mm. |
| Jednego programu bez połączenia z internetem | [WoodSketch](02-woodsketch.md) | Czy lista obejmuje każdą płytę i jak oznaczyć obrzeża. |
| Własnej konstrukcji, skosu albo modelu z parametrami | [FreeCAD z Woodworking](03-programy-instalowane.md#freecad-z-dodatkiem-woodworking) | Jak przenieść listę do programu rozkroju. |
| Nawiertów, rowków i rysunków pojedynczych części | [Carcassist](04-projektowanie-online.md#carcassist) | Po odjęciu obrzeża porównaj wymiary w tabeli i na planie. |
| Polskiego interfejsu | [e-meble lub GoEstima](04-projektowanie-online.md#e-meble) | W e-meble eksport jest płatny, w GoEstima obowiązują limity. |
| Rozkroju z gotowej listy | [MaxCut lub OPTIMIK na Windows, Freecut na Linuksie](05-rozkroj.md) | Rzaz, marginesy, usłojenie i liczba sztuk w bezpłatnej wersji. |
| Drzwi przesuwnych Sevroll | [Compositor](03-programy-instalowane.md#sevroll-compositor) | Najpierw wybierz system i tory, potem ustal głębokość wnętrza. |

## Zanim poświęcisz czas na rysowanie

Zapytaj punkt cięcia, czy przyjmuje listę formatek i sam układa rozkrój. Jeżeli tak, najważniejszy będzie czytelny wykaz elementów z obrzeżami i kierunkiem dekoru. Własny plan pomoże oszacować zużycie. Jeżeli kupujesz całe arkusze i tniesz samodzielnie, sprawdź też kolejność cięć i wymiary resztek.

**Model 3D** pokazuje, jak części do siebie pasują. **Lista formatek** określa wymiary, materiał i liczbę sztuk. **Rozkrój** wskazuje, z którego arkusza i w jakim układzie można te części wyciąć. Osobną dokumentacją są otwory, frezowania i okucia.

## Zawartość katalogu

1. [Porównanie 16 rozwiązań](01-porownanie.md) z podziałem na programy instalowane, przeglądarkowe i optymalizatory.
2. [WoodSketch krok po kroku](02-woodsketch.md) z prostym testem po instalacji.
3. [Pozostałe programy instalowane](03-programy-instalowane.md) i ograniczenia wersji demonstracyjnych.
4. [Projektowanie w przeglądarce](04-projektowanie-online.md) z wynikami dwóch prób.
5. [Programy do rozkroju](05-rozkroj.md) i zasady przenoszenia danych.
6. [Szafa próbna 1200 × 2400 × 600 mm](06-proba-szafy.md) z listą 15 elementów i kontrolą zużycia.
7. [Szablon projektu i zamówienia](07-szablon.md) do skopiowania dla własnej szafy.
8. [Źródła i zakres weryfikacji](08-zrodla.md) z odnośnikami do producentów.

## Użycie na GitHubie

Rozpakuj ZIP w katalogu repozytorium. Wszystkie pliki trafią do osobnego folderu `szafa-programy/`. Możesz go też przenieść w całości do `docs/`. GitHub pokaże ten plik po otwarciu katalogu, a odnośniki względne pozostaną aktywne. Do prowadzenia własnego projektu skopiuj szablon i zachowaj oryginał.
