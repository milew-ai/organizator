# Karta projektu szafy

[Start](README.md) · [Przykładowe dane](06-proba-szafy.md)

Skopiuj ten plik do katalogu projektu. Wypełnij pola w nawiasach kwadratowych. Wszystkie wymiary podawaj w mm. W publicznym repozytorium pomiń adres, dane zamawiającego i prywatną korespondencję.

## Identyfikacja

| Pole | Ustalenie |
|---|---|
| Nazwa i rewizja | [np. szafa-sypialnia, r01] |
| Data, program i wersja | [uzupełnij] |
| Plik modelu i nazwa eksportu | [uzupełnij] |
| Stan | [szkic / do wyceny / zweryfikowane do zamówienia] |
| Sposób rozliczenia | [pełne płyty / powierzchnia formatek / inny] |

## Pomiary i konstrukcja

| Parametr | Wartość lub decyzja |
|---|---|
| Szerokość wnęki na dole, w połowie i u góry | [ ] |
| Wysokość po lewej, w środku i po prawej | [ ] |
| Głębokość po obu stronach, przeszkody i listwy | [ ] |
| Docelowe szer. × wys. × gł. korpusu | [ ] |
| Głębokość całkowita z frontami, uchwytami i torami | [ ] |
| Luzy montażowe, miejsce na złożenie i ustawienie | [ ] |
| Boki, góra, dno i cokół | [które części są ciągłe, co wchodzi między nie] |
| Plecy i sposób osadzenia | [nakładane / w rowku / we wręgu, grubość i cofnięcie] |
| Drążki, półki, szuflady i ich prześwity | [ ] |
| Fronty i okucia | [system, model, karta katalogowa, zakładki i szczeliny] |
| Rysunki otworów, wykrojów i frezowań | [nazwy plików i strony bazowe] |

## Warunki punktu cięcia

- [ ] Potwierdzono, czy wymiary dotyczą części **przed oklejeniem**, czy **po oklejeniu**.
- [ ] Zapisano, kto uwzględnia grubość obrzeża i ewentualne frezowanie wstępne.
- [ ] Ustalono kolejność wymiarów, kierunek słojów i oznaczanie czterech krawędzi.
- [ ] Potwierdzono kody dekorów, rzeczywiste grubości, formaty i dostępność płyt.
- [ ] Ustalono rzaz, wyrównanie brzegów, minimalną szerokość części i dopuszczalne obroty.
- [ ] Sprawdzono wymagany format pliku, sposób wyceny, oznaczanie części i zwrot resztek.

### Jedna konwencja dla całej tabeli

**Wymiar w tabeli** [surowy / gotowy]. **Obrzeże odlicza** [wykonawca / projektant / nie dotyczy].

Patrząc na wskazaną stronę bazową, narysuj A poziomo, B pionowo. A1 to górna krawędź równoległa do A, A2 dolna, B1 lewa i B2 prawa. W pole krawędzi wpisz kod obrzeża i grubość albo kreskę. To konwencja robocza do uzgodnienia z punktem cięcia. Nie zakładaj, że najdłuższy wymiar biegnie wzdłuż wzoru.

| ID | Część | Dekor / gr. | A | B | Szt. | Słoje A/B/dowolnie | A1 | A2 | B1 | B2 | Strona bazowa / rysunek |
|---|---|---|---:|---:|---:|---|---|---|---|---|---|
| [B1] | [bok lewy] | [ ] | | | | | | | | | |
| [B2] | [bok prawy] | [ ] | | | | | | | | | |
| [D1] | [dno] | [ ] | | | | | | | | | |

Grupuj tylko części o takiej samej obróbce. Dla lustrzanych boków z różnymi otworami zachowaj oddzielne identyfikatory.

## Zestawienie kosztów

| Pozycja | Ilość | Jednostka | Cena jednostkowa brutto | Kwota brutto |
|---|---:|---|---:|---:|
| Korpus | | arkusz lub m² | | |
| Fronty | | arkusz lub m² | | |
| Plecy | | arkusz lub m² | | |
| Cięcie | | m lub usługa | | |
| Oklejanie według grubości | | m | | |
| Otwory, rowki, frezowanie | | szt. lub m | | |
| Zawiasy, prowadnice, drążki, pozostałe okucia | | komplet | | |
| Transport | | usługa | | |
| **Razem** | | | | |

## Ostatnia kontrola przed zamówieniem

- [ ] Liczba sztuk w modelu, eksporcie i rozkroju jest identyczna dla każdego materiału.
- [ ] Wymiary boku, półki i frontu zostały niezależnie przeliczone i porównane z eksportem.
- [ ] Na wizualizacji sprawdzono strony oklejania, kierunki dekoru i kolejność frontów.
- [ ] Dostęp do szuflad i miejsce na okucia sprawdzono przy otwartych drzwiach.
- [ ] Zweryfikowano rysunki nawiertów oraz oznaczono pozycje wyłączone z zamówienia.
- [ ] Wszystkie pliki do wyceny mają tę samą rewizję. Stare wersje są wyraźnie oddzielone.

## Pytanie do punktu cięcia

> Dzień dobry, przygotowuję listę formatek do szafy. Czy przyjmują Państwo CSV i mogą udostępnić wzór kolumn? Czy mam podać wymiary gotowe po oklejeniu, czy wymiary surowych płyt? Jak oznaczyć kierunek wzoru i krawędzie do oklejenia? Proszę również o informację, czy sami Państwo optymalizują rozkrój, czy płacę za całe płyty czy za formatki oraz jak rozliczane są resztki.

Przykład rzeczywistej konwencji można znaleźć w [formularzu Kobax](https://www.kobax.pl/userdata/public/assets/pliki-do-pobrania/formularz_zamowienia_na_ciecie_i_oklejanie_2020v1.pdf). Formularz dotyczy wymiaru po oklejeniu i domyślnie przypisuje usłojenie pierwszemu wymiarowi. Każdorazowo potwierdź własne ustalenia z wykonawcą.
