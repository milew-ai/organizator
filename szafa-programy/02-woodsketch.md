# WoodSketch jako program instalowany

[Start](README.md) · [Porównanie](01-porownanie.md) · [Próba liczbowa](06-proba-szafy.md)

**Najlepszy kandydat do pracy lokalnej w jednym darmowym programie.** Przydaje się szczególnie wtedy, gdy chcesz zachować własny model, wielokrotnie poprawiać geometrię i drukować karty poszczególnych płyt. Poniższe kroki wynikają z dokumentacji. Nie przeprowadziłem lokalnej instalacji.

[Pobieranie](https://woodsketch.net/) · [Wydania i instalatory](https://github.com/FMastro/woodsketch/releases) · [Instrukcja pierwszego projektu](https://woodsketch.net/help/first-project.html) · [Szablony](https://woodsketch.net/help/reference/templates.html)

## Co dostajesz

- Program na Windows, macOS i Linux, bez konta i abonamentu. Kod jest dostępny na licencji MIT lub Apache 2.0.
- Szablon `Cabinet` buduje boki, górę, dno, plecy i półki. Do otworów można dodać drzwi nakładane lub wpuszczane oraz szuflady. Osobne szablony obejmują m.in. drzwi i szufladę.
- Dobór połączenia wpływa na geometrię. Przykładowo półka wchodząca w rowek może być dłuższa od prześwitu między bokami.
- Z modelu powstają zestawienie części, plan cięć przelotowych dla płyt, lista zakupów i dokumentacja części. Można określić format surowca, kierunek włókien i rzaz.
- Plik `.woodsketch` zachowuje projekt. CSV przyda się do zestawienia wymiarów i porównania kolejnych wersji w Git.

## Pierwsza próba po instalacji

1. Pobierz wydanie dla swojego systemu i zanotuj wersję. Otwórz `Templates` i wybierz `Cabinet`. Wpisuj wymiary z przyrostkiem `mm`, np. `1200mm`. Instrukcja często posługuje się calami.
2. Zacznij od korpusu o szerokości 1200 mm i bokach 18 mm. Do testu wybierz połączenie na styk (`Butt joints`). Sprawdź, czy obie płyty poziome są pomiędzy pełnymi bokami. W razie innej konstrukcji zmodyfikuj model albo utwórz cztery osobne elementy.
3. Nadaj częściom czytelne nazwy w `Entity Info`. Zwróć uwagę na lewe i prawe elementy z różnymi otworami. Rozróżnij je nawet przy tych samych wymiarach.
4. Przypisz surowiec płytowy. Oddziel płytę korpusu, dekor frontów i cienkie plecy. Sprawdź, czy program rozpoznał rzeczywistą grubość każdej grupy. Jeśli potrzebnej grubości brakuje w katalogu, nie zastępuj jej bez przeliczenia podobną grubością calową.
5. Otwórz `Cut List → Parts`. Przy opisanym układzie szerokość góry powinna wynosić `1200 − 2 × 18 = 1164 mm`. Zmień szerokość korpusu w `Sizes` na 1300 mm. Oczekuj 1264 mm. Sprawdź ponownie ręczne poprawki, jeśli przebudowujesz element z szablonu.
6. W `Stock & kerf` wpisz rzeczywiste wielkości arkuszy i rzaz. W `Cutting diagrams` skontroluj, czy długi bok leży wzdłuż usłojenia i czy program wykorzystuje właściwy rodzaj materiału.
7. Wyeksportuj części do CSV. Do wydruku służą `Cut List → Print cut sheet` oraz `File → Print Build Sheets`. Zapisz model i otwórz go ponownie przed rozrysowaniem całej szafy.

## Co zweryfikować przy płycie laminowanej

| Pytanie | Postępowanie |
|---|---|
| Czy lista podaje obrzeże osobno dla każdej krawędzi i odejmuje jego grubość? | W sprawdzonych materiałach nie znalazłem jednoznacznego potwierdzenia. Dopisz krawędzie w [karcie projektu](07-szablon.md) i uzgodnij wymiar z usługodawcą. |
| Czy da się zarezerwować margines na wyrównanie krawędzi arkusza? | Jeśli brak osobnej opcji, można do szacowania podać format użytkowy po obcięciu obu brzegów. Zapisz tę decyzję, aby drugi raz nie odjąć marginesu. |
| Czy szablon obejmuje cały system drzwi przesuwnych i drążki? | Dokumentacja opisuje m.in. drzwi na zawiasach. Dla prowadnic i drążków zostaw osobne pozycje w zestawieniu okuć. |
| Czy otwory odpowiadają kupionym zawiasom? | Przed zleceniem wiercenia porównaj kartę części z rysunkiem konkretnego okucia. |

**Kiedy zmienić narzędzie?** Gdy więcej czasu zajmuje ręczne opisywanie oklein niż samo projektowanie, sprawdź [Tulzoo i Carcassist](04-projektowanie-online.md). Gdy swoboda szkicowania nietypowej bryły jest ważniejsza, rozważ [FreeCAD](03-programy-instalowane.md).
