# Próba liczbowa na szafie 1200 × 2400 × 600 mm

[Start](README.md) · [Instrukcja Tulzoo](04-projektowanie-online.md) · [Własny projekt](07-szablon.md)

**Po co ten przykład?** Można porównać dwa programy bez ponownego projektowania szafy. Wpisz te same części do optymalizatora i sprawdź liczbę sztuk, pole powierzchni oraz liczbę arkuszy według materiału.

To wbudowany przykład [Tulzoo](https://tulzoo.com/cabinet-designer/) po zmianie grubości korpusu na 18 mm. Nie jest gotowym zamówieniem. Podane wartości pochodzą z widoku `Parts`. Nie ustalałem zgodności konstrukcji z konkretnymi okuciami ani konwencji wymiarowania danej hurtowni.

## 1. Co przeliczyło się po zmianie grubości

Wymiary zewnętrzne pozostały bez zmian. Cokół ma wysokość 80 mm, plecy HDF mają grubość 3 mm, a górę i dno osadzono między bokami.

| Wymiar w mm | Korpus 16 mm | Korpus 18 mm | Sprawdzenie dla 18 mm |
|---|---:|---:|---|
| Długość góry i dna | 1168 | 1164 | 1200 − 2 × 18 |
| Wysokość przegrody | 2288 | 2284 | 2400 − 80 − 2 × 18 |
| Szerokość pojedynczej półki | 574 | 571 | (1200 − 3 × 18) / 2 − 2 |
| Głębokość boku | 597 | 597 | 600 − 3 |
| Głębokość półki | 587 | 587 | 597 − 10 |

Wzór na półkę odtwarza widoczny wynik. W tym przykładzie różnica względem prześwitu to łącznie 2 mm. Nie przenoś tej wartości automatycznie do innego systemu podpórek. Podobnie należy sprawdzić, czy głębokość podana w kreatorze obejmuje fronty i uchwyty.

## 2. Lista 15 elementów

Identyfikatory są robocze. Kolejność wymiarów zachowuje kolejność z programu. Dla próbnego rozkroju przyjmij pierwszy wymiar wzdłuż długości arkusza. Zapis „przód” dotyczy krawędzi zwróconej do użytkownika po montażu. Przed zamówieniem nanieś oznaczenia na szkic każdej części.

| ID | Element | Materiał | Grubość mm | A mm | B mm | Szt. | Okleina według podglądu |
|---|---|---|---:|---:|---:|---:|---|
| B1 | Bok 1 | Biały | 18 | 2400 | 597 | 1 | Przód 0,4 mm |
| B2 | Bok 2 | Biały | 18 | 2400 | 597 | 1 | Przód 0,4 mm |
| P1 | Przegroda | Biały | 18 | 2284 | 597 | 1 | Przód 0,4 mm |
| D1 | Dno | Biały | 18 | 1164 | 597 | 1 | Przód 0,4 mm |
| G1 | Góra | Biały | 18 | 1164 | 597 | 1 | Przód 0,4 mm |
| S1 | Półki | Biały | 18 | 571 | 587 | 6 | Przód 0,4 mm |
| C1 | Cokół | Biały | 18 | 1164 | 80 | 1 | Brak |
| F1 | Drzwi 1 | Dąb naturalny | 18 | 2318 | 598 | 1 | Wszystkie 2 mm |
| F2 | Drzwi 2 | Dąb naturalny | 18 | 2318 | 598 | 1 | Wszystkie 2 mm |
| T1 | Plecy | HDF | 3 | 2316 | 1196 | 1 | Brak |

### Dane do skopiowania

To neutralny zapis do testu, ze średnikiem jako separatorem. Dopasuj nazwy i kolejność kolumn do importera. Pole `A_mm` opisuje ułożenie na arkuszu. Nie sortuj liczb w wierszu. Blok pomija okleiny i wiercenia, więc należy zachować również tabelę powyżej.

```csv
ID;Material;Grubosc_mm;A_mm;B_mm;Szt
B1;BIALY;18;2400;597;1
B2;BIALY;18;2400;597;1
P1;BIALY;18;2284;597;1
D1;BIALY;18;1164;597;1
G1;BIALY;18;1164;597;1
S1;BIALY;18;571;587;6
C1;BIALY;18;1164;80;1
F1;DAB;18;2318;598;1
F2;DAB;18;2318;598;1
T1;HDF;3;2316;1196;1
```

## 3. Kontrola powierzchni i liczby płyt

Pola liczę z wymiarów tabeli według `A × B × liczba sztuk / 1 000 000`. Do niezależnego sprawdzenia zakładam jednakowe arkusze 2800 × 2070 mm dla każdego materiału. To założenie testowe. Sprawdź dostępny format HDF u sprzedawcy.

| Grupa | Szt. | Powierzchnia części | Arkusze w Tulzoo | Wykorzystanie pełnego formatu |
|---|---:|---:|---:|---:|
| Korpus biały 18 mm | 12 | 7,723146 m² | 2 | 66,6% |
| Fronty dębowe 18 mm | 2 | 2,772328 m² | 1 | 47,8% |
| Plecy HDF 3 mm | 1 | 2,769936 m² | 1 | 47,8% |
| **Razem** | **15** | **13,265410 m²** | **4** | **57,2%** |

Tulzoo pokazało 13,27 m² po zaokrągleniu. Samo podzielenie 13,265410 m² przez 5,796 m² i zaokrąglenie w górę dałoby trzy arkusze. Tymczasem sam biały korpus wymaga co najmniej dwóch. Odrębny dekor frontów oraz inna grubość pleców wymagają jeszcze po jednym arkuszu.

## 4. Czy cztery arkusze rzeczywiście wystarczą?

Poniższy układ pasów to **niezależna kontrola geometryczna** na podstawie wymiarów tabeli. Zakładam rzaz 3 mm i wyrównanie po 10 mm z każdej strony, więc pozostaje 2780 × 2050 mm. Nie odejmuję dodatkowo obrzeży. Wszystkie części mieszczą się bez obrotu. Długość pasa biegnie wzdłuż 2780 mm.

| Arkusz | Podział na pasy | Kontrola miejsca |
|---|---|---|
| 1. Biały | Trzy pasy po 597 mm na B1, B2, P1 oraz pas 80 mm na C1 | Szerokość z trzema rzazami to 1880 mm. Najdłuższy element ma 2400 mm. |
| 2. Biały | Pas 597 mm na D1 i G1 jeden za drugim. Dwa pasy po 587 mm, po trzy S1 w każdym. | Szerokość 1777 mm. Dno i góra zajmują 2331 mm długości z rzazem. Trzy półki zajmują 1719 mm z dwoma rzazami. |
| 3. Dąb | Dwa pasy po 598 mm, po jednym skrzydle w każdym | Szerokość z rzazem 1199 mm, długość 2318 mm. |
| 4. HDF | Jeden pas 1196 mm na T1 | Długość 2316 mm. |

Podane szerokości obejmują rzazy między potrzebnymi pasami. Na każdym arkuszu zostaje też miejsce na oddzielenie ostatniego pasa od reszty. Suma powierzchni wyznacza dolną granicę dla każdego materiału, a ten układ pokazuje, że można ją osiągnąć. **Cztery arkusze to minimum dla tych konkretnych danych.** Nie jest to dowód minimalnej długości cięć ani najniższej ceny.

### Co sprawdzić, jeśli wynik jest inny

- **Trzy arkusze** mogą oznaczać połączenie dekorów, pominięcie HDF, użycie resztek z magazynu albo zaimportowanie jednej półki zamiast sześciu.
- **Pięć lub więcej** może wynikać z innego formatu arkusza, podwójnego marginesu, wymuszenia ciągłości wzoru lub ograniczeń maszyny. Zestaw wynik z tabelą pasów.
- **Wymiar różni się o 1–2 mm** po zmianie okleiny. Ustal, czy oglądasz wymiar surowy, czy gotowy. [Próba Carcassist](04-projektowanie-online.md#carcassist) pokazuje konkretny przypadek.
- **Koszt jest wyższy mimo tej samej liczby arkuszy.** Porównaj oklejanie, metry cięć, otwory, frezowania i transport. Osobno wyceń zakup pełnego HDF oraz samych pleców na wymiar.
