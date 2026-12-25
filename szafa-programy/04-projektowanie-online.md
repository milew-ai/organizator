# Projektowanie w przeglądarce

[Start](README.md) · [Próba szafy](06-proba-szafy.md) · [Źródła](08-zrodla.md)

W Tulzoo i Carcassist wykonałem opisane niżej próby na wbudowanych przykładach. Oba interfejsy udostępniły pobieranie plików bez rejestracji. Obserwacja pobrania nie potwierdza jeszcze poprawności każdej kolumny w pliku ani zgodności z importem w hurtowni. e-meble i GoEstima oceniłem z dokumentacji.

## Tulzoo Cabinet Designer

[Otwórz edytor](https://tulzoo.com/cabinet-designer/) · [Opis bezpłatnych funkcji](https://tulzoo.com/furniture-design/)

**Mój wybór dla początkującego.** Projektant uruchomił się z gotową szafą. Można zmieniać układ półek, dodać drążek i szuflady, obejrzeć wnętrze bez frontów i przejść do listy płyt bez tworzenia własnych reguł wymiarowych.

### Jak odtworzyć próbę

| Miejsce w interfejsie | Co zrobić i co sprawdzić |
|---|---|
| `Wardrobe → Size` | Odczytaj szerokość, wysokość i głębokość. W mojej próbie startowej było to 1200 × 2400 × 600 mm. |
| `Size → More settings → Construction` | Sprawdź sposób osadzenia góry, cokół i plecy. Widziałem opcję HDF nakładanego oraz brak pleców. |
| `Boards and edges → Carcass board` | Zmień grubość korpusu z 16 na 18 mm. Grubość frontów jest niezależna. |
| `Inside` oraz `Doors` | Ustal przegrody, drążek, półki i skrzydła. Przy własnym układzie sprawdź dostęp do szuflad po otwarciu drzwi. |
| `Show the bottom panel → Parts` | Porównaj wymiary, ilości i symbole obrzeży. Przy zmianie grubości długość dna spadła z 1168 do 1164 mm. |
| `Cutting layout` | Obejrzyj rozkład według dekoru. W próbie były dwa arkusze białe, jeden na fronty i jeden HDF. |
| `File → Export → CSV — Parts list` | Pobierz listę do arkusza. W menu jest też osobna mapa wierceń, której nie używałem w tej próbie. |
| `Download PDF` i `File → Download file (.json)` | PDF służy do przeglądu, a JSON pozwala zachować edytowalną kopię. Automatyczny zapis w przeglądarce powiązany jest z jej profilem. |

**Wynik próby.** Zmiana grubości korpusu wpłynęła również na przegrodę i sześć półek. Przeglądarka zarejestrowała pobrania CSV i PDF bez okna płatności. [Pełna tabela i kontrola obliczeń](06-proba-szafy.md) pozwalają odtworzyć wynik.

**Granice zastosowania.** Dla wpuszczanych pleców, niestandardowego rowka lub konkretnych prowadnic sprawdź wymiary na osobnym przekroju. Nie zakładaj też, że symbole obrzeży przesądzają, czy podano wymiar przed oklejeniem, czy po nim. Sprawdź konwencję na jednej części. Widoczna w narzędziu wycena zależy od wprowadzonych stawek.

## Carcassist

[Otwórz planer](https://carcassist.com/app) · [Funkcje](https://carcassist.com/en/features) · [Instrukcja rozkroju](https://carcassist.com/wiki/en/12-cut-list.html)

**Wybrałbym go, gdy liczą się wiercenia i konstrukcja pleców.** Program ma warianty połączeń, podziały pionowe i poziome, drzwi i szuflady, otwory pod podpórki i System 32. Osobno ustawia się materiał, oklejanie oraz plecy w rowku lub nakładane. Dostępne są listy części i okuć, dokumentacja DXF i model STEP. Projekt można zachować jako JSON.

Rozkrój pozwala wybierać między układem oszczędzającym materiał a cięciem pasami. Dla wybranych frontów można zachować ciągłość dekoru. To przydatne, gdy wzór ma przechodzić z jednej szuflady na drugą. Sama blokada obracania części zachowuje jedynie kierunek.

### Próba z obrzeżem o grubości 1 mm

W domyślnym korpusie 600 × 720 × 560 mm z płyty 19 mm sprawdziłem opcję `Material & Kanten → Kante vom Zuschnitt abziehen`. Oznacza ona pomniejszenie wymiaru cięcia o okleinę. W próbie obrzeże opisano na przedniej krawędzi. Włączyłem odliczenie i porównałem `Teileliste` z `Schnittliste`.

| Element | Lista przed włączeniem | Lista po włączeniu | Etykieta na rozkroju po włączeniu |
|---|---:|---:|---:|
| Bok | 720 × 560 | 720 × 559 | 720 × 560 |
| Góra | 562 × 560 | 562 × 559 | 562 × 560 |
| Dno | 562 × 537 | 562 × 536 | 562 × 537 |
| Półka | 560 × 532 | 560 × 531 | 560 × 532 |

Wszystkie wartości są w mm. Po powrocie do tabeli nadal widniały wymiary pomniejszone. W planie widziałem też rzaz 3 mm oraz wyrównanie po 10 mm z każdej strony. Pobranie listy CSV rozpoczęło się bez logowania.

**Wniosek praktyczny.** Te dwa widoki w próbie prezentowały różne wartości. Nie ustaliłem, czy różnica dotyczy tylko etykiet, czy również geometrii cięć i wszystkich eksportów. Przed produkcją porównaj ten sam element w pliku CSV, na planie i na rysunku części. Jeśli firma przyjmuje wymiar gotowy i sama odejmuje obrzeże, nie pomniejszaj go wcześniej. Gdy potrzebujesz wymiarów surowych, potwierdź jedną sztukę i dopiero z zatwierdzonej listy wygeneruj plan.

## e-meble

[Projektant i FAQ](https://www.e-meble.com/)

Polski kreator oferuje szablony szaf, podziały wnętrza, ukrywanie frontów i różne materiały. Po zmianie rozmiaru przelicza formatki. Optymalizacja uwzględnia rzaz oraz usłojenie, a zestawienie obejmuje długość okleiny. Producent opisuje wybór kolumn CSV i dodatkowy DXF dla części nieregularnych.

**Kiedy warto zapłacić?** Gdy zależy Ci na polskim interfejsie, a hurtownia przyjmie wygenerowany CSV. Modelowanie nie wymaga konta. Eksport listy cięcia rozliczany jest kredytami w złotych. Producent podaje cenę pakietu w oknie eksportu i dopuszcza ponowny eksport tego samego projektu w ciągu 24 godzin bez następnego kredytu. Nie znalazłem publicznej, stałej ceny pojedynczego eksportu.

## GoEstima

[Zakres narzędzi](https://goestima.pl/program-do-wyceny-mebli-funkcjonalnosci) · [Plany](https://goestima.pl/premium)

Polskie narzędzie łączy projekty 2D i 3D z wycenami, rozkrojem i dokumentacją nawiertów. Producent opisuje eksport list w kilku układach CSV, m.in. dla CutList Optimizer i programów stosowanych w hurtowniach. Takie połączenie przydaje się przy większej liczbie wycen.

Plan FREE jest bezterminowy i nie wymaga karty. Publiczny opis podaje limity startowe dla projektowania, rozkroju i nawiertów bez jednoznacznego określenia dostępnej liczby operacji każdego typu. Przed rozrysowaniem całej szafy sprawdź w bezpłatnej wersji zapis, poprawkę projektu, ponowne przeliczenie i eksport w wymaganym formacie. Nie zaliczam pełnego eksportu produkcyjnego do potwierdzonych bezpłatnych funkcji.
