# Pozostałe programy instalowane

[Start](README.md) · [WoodSketch](02-woodsketch.md) · [Optymalizatory](05-rozkroj.md) · [Źródła](08-zrodla.md)

Najpierw zdecyduj, czy wolisz projektować każdą płytę, czy wybierać typ korpusu i wpisywać parametry. Przy skosach i nietypowych wycięciach opłaca się swoboda modelowania. Przy standardowej szafie kreator pozwala szybciej dojść do zestawienia.

## FreeCAD z dodatkiem Woodworking

**Dla osoby, która chce zbudować własny model parametryczny i rozwijać go w kolejnych projektach.** Bezpłatny FreeCAD jest dostępny na Windows, macOS i Linux. Woodworking jest osobnym dodatkiem z otwartym kodem. Autor udostępnia też zestaw dla Linuksa ze sprawdzoną wersją silnika. Przed aktualizacją zapisz wersje obu składników i zachowaj działający model.

1. Skorzystaj z `magicStart` lub otwórz przykład `Merged_002` z [katalogu modeli parametrycznych](https://github.com/dprojects/Woodworking/blob/master/Examples/Parametric/README.md).
2. Ustal szerokość, wysokość, głębokość i grubość materiału jako wspólne parametry. Każda rzeczywista płyta powinna dać się zidentyfikować w modelu.
3. Narzędzia `magicDowels` i `magicDriller` pomagają w rozmieszczeniu łączników i wierceń. Przy skosach zachowaj także zwymiarowany rysunek obrysu.
4. Uruchom `getDimensions` i sprawdź liczbę części. Narzędzie `sheet2export` obsługuje m.in. CSV, JSON i Markdown. Tabelę Markdown można wprost przeglądać w repozytorium.
5. Do prostokątnych płyt wybierz [optymalizator](05-rozkroj.md). Na Windows rozważyłbym MaxCut, na Linuksie Freecut. Najpierw przenieś dwie różne formatki i sprawdź kolumny. Nie testowałem bezpośredniej wymiany plików między tymi programami.

**Ograniczenie** dotyczy przede wszystkim nakładu pracy. Wymiary będą zmieniać się poprawnie tylko tam, gdzie model zawiera odpowiednie zależności. Prostokąt opisujący skośną część wystarcza do wycięcia półfabrykatu. Sam skos wymaga osobnego rysunku lub obróbki.

[FreeCAD](https://www.freecad.org/download/) · [Woodworking i instalacja](https://github.com/dprojects/Woodworking)

## SketchUp z OpenCutList

**Dobry wybór przy posiadanej wersji komputerowej SketchUp obsługującej rozszerzenia.** Każdą formatkę modeluj jako komponent. Przypisz materiał płytowy, sprawdź orientację osi i widoczność elementów. Lista części zależy od zaznaczenia i widoczności. Po zmianie sceny lub modelu wygeneruj ją ponownie.

OpenCutList potrafi generować zestawienia, diagramy rozkroju, etykiety, koszt i masę. Oferuje eksport listy do CSV. Ułatwia przygotowanie powtarzalnych elementów i śledzenie numerów części.

**Koszt wejścia** zależy od SketchUp. Bezpłatna edycja webowa i wersja na iPada nie uruchamiają OpenCutList. Przy zakupie od zera potrzebny jest odpowiedni wariant komputerowy, np. Pro. Dlatego nie zaliczam tego zestawu do stałych rozwiązań za 0 zł dla nowego użytkownika.

[Zgodność wtyczki](https://docs.opencutlist.org/getting-started/installing) · [Działanie listy](https://docs.opencutlist.org/features/parts) · [SketchUp Free](https://help.sketchup.com/en/admin/sketchup-free)

## Meblarz 3D

Polski program z parametrycznym projektowaniem i bibliotekami mebli. W zależności od edycji oferuje raporty i przekazywanie danych do dalszej obróbki. Wersja bezpłatna nie ma limitu czasu, ale nie pozwala zapisywać ani drukować rysunków. Raporty i eksport do rozkroju obejmują najwyżej **10 sztuk**.

W szafie testowej występuje 10 wierszy i 15 części. Sama liczba wierszy może więc mylnie sugerować, że cały mebel zmieści się w limicie. Przed kupnem sprawdź, czy konkretna edycja obsługuje potrzebny raport oraz integrację z wybranym programem rozkroju.

[Wersje](https://meblarz3d.eu/) · [Ograniczenia](https://meblarz3d.eu/pomoc/)

## PRO100 i Nowy Rozkrój

PRO100 służy do projektowania mebli i wnętrz. Współpracujący z nim Nowy Rozkrój ma regulację rzazu, wyrównanie brzegów arkusza, cięcie pasami, obsługę oklein, magazyn odpadów i etykiety. To przydatny zestaw dla warsztatu, który wielokrotnie wykorzystuje te same materiały.

**Ważne ostrzeżenie producenta.** W PRO100 7 DEMO wyłączone są m.in. zapis, raporty, wydruk i eksport. Nowy Rozkrój DEMO celowo nieznacznie zmienia wymiary przed rozmieszczeniem części. Tego wyniku nie należy przekazywać na piłę. Pełny zestaw jest komercyjny.

[Opis rozkroju](https://www.ecru.pl/pl/nowy-rozkroj) · [Warunki obu wersji demonstracyjnych](https://www.ecru.pl/pl/dnd2/cty/wersje-demo)

## PolyBoard i OptiCut

Rozwiązanie dla Windows. PolyBoard pozwala przygotować konstrukcję szafy i obejrzeć ją w 3D, a OptiCut odpowiada za optymalizację cięcia. Wersja demonstracyjna PolyBoard nie pozwala wydrukować ani wyeksportować list cięcia, planów i plików CNC. W wynikach demonstracyjnego OptiCut brakuje części danych produkcyjnych.

Warto sprawdzić, jeśli planujesz częstsze projektowanie i rozważasz licencję komercyjną. Do pojedynczej szafy przy założeniu 0 zł wybrałbym program z dostępnym eksportem.

[Ograniczenia wersji](https://wooddesigner.org/help-centre/difference-free-paid-versions-software/) · [Wymagania](https://wooddesigner.org/help-centre/software-system-requirements/)

## Sevroll Compositor

Darmowe narzędzie do projektowania fasad w systemach Sevroll. Pomaga dobrać profile i wypełnienia drzwi przesuwnych, składanych lub rozwieranych, wizualizować warianty i przygotować zamówienie komponentów.

Wykorzystaj je po ustaleniu wymiaru otworu i przed zatwierdzeniem głębokości półek. Ustal miejsce zajmowane przez tory, położenie zakładek i dostęp do szuflad po przesunięciu skrzydła. Rozkrój płyt korpusu przygotuj w głównym programie. Dla innego producenta używaj jego rysunków i reguł wymiarowania.

[Strona producenta i pobieranie Compositor](https://sevroll.com/pl/baza-wiedzy/programy/)
