# WoodSketch — CLI (`woodsketch-cli`) i przepis projektu

Stan: 26.12.2026, WoodSketch 0.2.21. Odkryte przy okazji rysowania korpusu szafy próbnej.

## Gdzie jest

Obok programu leży **`woodsketch-cli.exe`**:

`C:\Users\andrzej\AppData\Local\WoodSketch\current\woodsketch-cli.exe`

To znacznie pewniejszy sposób budowania modelu niż klikanie w GUI. CLI jest też serwerem MCP (`woodsketch-cli mcp` po stdin/stdout) — w OpenCode/MCP nie było skonfigurowanego serwera WoodSketch, więc korzystałem z tych samych narzędzi przez zwykłe wywołania CLI.

## Najważniejsze polecenia

```powershell
$cli = "$env:LOCALAPPDATA\WoodSketch\current\woodsketch-cli.exe"

& $cli guide                                  # instrukcja pisania przepisu dla agentów (JSON)
& $cli schema -o recipe.schema.json           # schemat JSON przepisu
& $cli build recipe.json -o model.woodsketch  # zbuduj model z przepisu (waliduje połączenia)
& $cli summary model.woodsketch               # wymiary, części, połączenia, ostrzeżenia
& $cli cutlist model.woodsketch [--csv]       # lista cięć (tekst lub CSV)
& $cli movement model.woodsketch              # kontrola ruchu drewna litego
& $cli render model.woodsketch -o widok.png --view iso|front|top|right --size 1400x1000 --no-axes
& $cli cutsheet model.woodsketch -o arkusz.html    # arkusz cięcia do druku
& $cli buildsheets model.woodsketch -o karty.html  # karta każdej części i montaż
& $cli export model.woodsketch -o model.obj|model.stl|model.dxf|model.svg [--mm]
& $cli recipe model.woodsketch -o recipe.json # odczyt modelu z powrotem jako przepis
```

`woodsketch-cli help` wypisuje skróconą listę. `woodsketch-cli mcp` służy do podłączenia jako serwer MCP w kliencie obsługującym MCP.

## Struktura przepisu (JSON)

- `"units": "mm"` — wszystkie liczby bez jednostki są wtedy w milimetrach. Oś **Z w górę**, X w prawo, Y od przodu do tyłu; przód mebla to **−Y**.
- `"materials"`: własny materiał np.
  ```json
  { "id": "white", "name": "Biała płyta 18 mm", "kind": "sheet", "color": [236, 232, 224],
    "stock": { "thicknesses": [18], "sheets": [[2800, 2070]] } }
  ```
  `kind`: `sheet`, `solid wood`, `lumber`, `hardware`, `other`. `stock` mówi, jakie wymiary są w sprzedaży (bez tego CLI zakłada formaty calowe z biblioteki).
- `"kerf": 3` — rzaz w mm.
- `"parts"`: każda płyta to prostopadłościan. `at` = **najniższy narożnik** (najmniejsze x, y, z). `size` = `[długość, szerokość, grubość]`; `"length"` i `"width"` mówią, na której osi leży długość i szerokość. Przykład półki leżącej: `"size": [571, 587, 18], "length": "x", "width": "y"` (grubość wypada na Z).
- `"called"` — wspólna nazwa dla kilku sztuk tego samego wymiaru (np. 6 półek `S1 Półka` — lista cięć sumuje je w jedną pozycję ×6).
- `"joints"`: `{ "kind": "dowels", "part": "D1 Dno", "into": "B1 Bok lewy", "options": { "count": 2, "diameter": 8, "depth": 15 } }`. Inne rodzaje: `let_in`, `cut_overlap`, `mortise_and_tenon`, `biscuits`, `loose_tenons`, `pocket_screws`, `box_joint`, `dovetails`, `splines`, `half_lap`, `housing` itd. Części muszą się stykać albo nachodzić na siebie.
- `"groups"`: grupuje części (np. cały korpus w jednej grupie).
- `"templates"`: gotowe szablony `cabinet`, `table`, `door`, `drawer`, `face_frame` (parametry w `sizes`). Szablon `cabinet` buduje boki, górę, dno, półki i plecy; nie robi sam z siebie cokołu ani przegrody.

## Pułapki (sprawdzone)

1. **CLI pokazuje wymiary w calach**, nawet gdy przepis ma `"units": "mm"` — `summary` i `cutlist --csv` wypisują cale/ułamki (np. `94 1/2"` = 2400 mm, `0.7087` = 18 mm). Nie zmieniło tego `"units": "millimeters"` w `%APPDATA%\WoodSketch\data\app.ron`. Przeliczać ręcznie: mm = cale × 25,4 (albo wpisywać i czytać wymiary z przepisu).
2. **Arytmetyka w parametrach sprawiła kłopot** w 0.2.21: przepis z `parameters` (`width` 1200, `board` 18) i wyrażeniem `"width - 2*board"` dał złe długości (np. 1198,58 zamiast 1164; `"height - plinth - 2*board"` dało 2318,58 zamiast 2284). Najprawdopodobniej mnożenie w wyrażeniach miesza jednostki. Bezpieczniej wpisywać **jawne liczby** i po zbudowaniu sprawdzić `summary`/`cutlist`; jeśli używać parametrów, weryfikować każdą część.
3. **Brak pliku wyniku, gdy walidacja zgłosi błędy** — `build` nie zapisze `.woodsketch`, dopóki wszystkie błędy (np. „doesn't touch”) nie znikną. Komunikaty podają indeks `joints[i]` i nazwy części.
4. **Render** wymaga pliku `.woodsketch` (albo przepisu); `--no-axes` usuwa osie, `--view front|iso|top|right`, `--size szer×wys`, `--fit 0.9`.
5. **Otwarcie w aplikacji**: plik `.woodsketch` otwiera się w WoodSketch przez File → Open. Według `guide` aplikacja obserwuje otwarty plik i przeładowuje zmiany zapisane przez MCP/CLI (w tej sesji nie sprawdzałem tego mechanizmu w GUI).
6. **`summary` pokazuje wymiary calowe**, a nazwy materiałów i części zostają z przepisu. `movement` przy samych płytach drzewnych wypisuje „No solid-wood parts.”

## Przykład w repo

Korpus szafy próbnej 1200×2400×600 mm:

- przepis: `szafa/projekty/szafa-probna-korpus.json`
- model: `szafa/projekty/szafa-probna-korpus.woodsketch`
- rendery: `szafa/projekty/szafa-probna-korpus-iso.png`, `szafa/projekty/szafa-probna-korpus-front.png`

Wersja z dwoma frontami (15 elementów z tabeli szafy próbnej):

- przepis: `szafa/projekty/szafa-probna-fronty.json`
- model: `szafa/projekty/szafa-probna-fronty.woodsketch`
- rendery: `szafa/projekty/szafa-probna-fronty-iso.png`, `szafa/projekty/szafa-probna-fronty-front.png`

Przepis korpusu ma 13 płyt: 2 boki, przegroda, dno, góra, cokół, 6 półek (po 3 na stronę) i plecy HDF 3 mm. Wersja z frontami dokłada materiał „Dąb naturalny 18 mm” i dwie płyty F1/F2 po 2318 × 598 × 18 mm w płaszczyźnie y = −18…0 mm (przed czołem korpusu). Fronty nakładane: lewy x = 1…599, prawy x = 601…1199 (1 mm przy bokach, 2 mm między drzwiami), z = 81…2399 (1 mm od cokołu i od góry). Głębokość z frontami rośnie z 600 do 618 mm — w modelu `summary` pokaże ~24 5/16 cala (618 mm zaokrąglone do 1/16 cala). Materiały: biała płyta 18 mm, dąb 18 mm i HDF 3 mm na arkuszach 2800×2070 mm, rzaz 3 mm. Połączenia: 8 złączy na kołki 8 × 30 mm (po 2 na styk: dno/góra z bokami, przegroda z dnem i górą, cokół z bokami); półki są ruchome (bez połączeń w modelu), plecy HDF i fronty bez połączeń. Zawiasy, uchwyty i okleina krawędzi są poza modelem.

**Uwaga o formacie płyty:** 2800 × 2070 mm to typowy arkusz płyty meblowej w Polsce; 2400 mm to wysokość szafy, a nie format płyty. Dwa fronty 2318 × 598 mm mieszczą się na jednym arkuszu (2 pasy po 598 mm + rzaz = 1199 mm).

Wersja z drzwiami otwartymi na 90°:

- przepis: `szafa/projekty/szafa-probna-otwarte.json`
- model: `szafa/projekty/szafa-probna-otwarte.woodsketch`
- rendery: `szafa/projekty/szafa-probna-otwarte-iso.png`, `szafa/projekty/szafa-probna-otwarte-front.png`

Oba fronty są obrócone o 90° na zewnątrz wokół pionowych osi zawiasów (x = 0 i x = 1200 mm, y = 0): F1 ma `at: [-18, -599, 81]`, F2 `at: [1200, -599, 81]`, oba `size: [2318, 598, 18]`, `length: "z"`, `width: "y"`. Wymiary cięcia i `summary` materiałów się nie zmieniają — zmienia się tylko położenie frontów; gabaryt rysunku rośnie do 1236 × 1199 × 2400 mm. Walidacja i `movement`: bez błędów.

## Fronty, tagi i „otwieranie” drzwi w programie

- **Brak animacji otwierania drzwi:** WoodSketch 0.2.21 nie ma wbudowanego otwierania skrzydeł ani symulacji zawiasów. `moves: true` w grupie oznacza tylko „przedmiot ruchomy” (drawer/door) i wyłącza jego części z kontroli pracy drewna; nie tworzy osi obrotu ani animacji.
- **Tag do ukrywania frontów:** w przepisie można dodać `"tags": [{ "name": "Fronty" }]` i na grupach `"tag": "Fronty"`, a każdy front dać jako osobną grupę (`Front lewy` z `F1 Drzwi lewe`, `Front prawy` z `F2 Drzwi prawe`, oba `moves: true`). W aplikacji panel **Tags** pozwala jednym kliknięciem ukryć/pokazać tag „Fronty” i zobaczyć wnętrze bez ruszania geometrii. `tags[].hidden: true` ustawia tag ukryty już przy otwarciu.
- **Tagi jako warstwy — foldery (`folder: true`, `inside`):** można zrobić folder tagów i osobne tagi na każde skrzydło:
  ```json
  "tags": [
    { "name": "Drzwi", "folder": true },
    { "name": "Front lewy", "inside": "Drzwi" },
    { "name": "Front prawy", "inside": "Drzwi" }
  ]
  ```
  Grupy dostają `"tag": "Front lewy"` / `"tag": "Front prawy"`. W pliku `.woodsketch` tagi wyglądają tak: `{"name":"Drzwi","visible":true,"folder":true}`, `{"name":"Front lewy","visible":true,"parent":0}`, `{"name":"Front prawy","visible":true,"parent":0}`; instancje grup mają `"tag": 1` / `"tag": 2`. Ukrycie tagu-folder (`visible: false`) ukrywa wszystko w środku; `select --tag Drzwi` zwraca oba skrzydła, `select --tag "Front lewy"` tylko lewe. `render` nie rysuje geometrii z ukrytego tagu (sprawdzone na tym modelu).
- **Gotowy model z warstwami:** `szafa/projekty/szafa-probna-warstwy.json` / `.woodsketch` (folder „Drzwi” + tagi „Front lewy”, „Front prawy”); rendery: `szafa-probna-warstwy-iso.png` (oba widoczne), `szafa-probna-warstwy-bez-prawego-iso.png` (ukryty prawy), `szafa-probna-warstwy-bez-drzwi-iso.png` (ukryty folder). Instrukcja w GUI: panel **Tags** (`+` nowy tag, ikona folderu z plusem nowy folder, przeciągnięcie lub prawy klik → *Move to* przenosi tag do folderu, oko pokazuje/ukrywa, prawy klik → *Select All Tagged*); tag przypisuje się w **Entity Info** zaznaczonej grupy/komponentu (nigdy do ścian/krawędzi). Tagi-folderów nie da się przypisać do obiektu — tylko zwykłe tagi w środku.
- **Ręczne otwarcie w GUI:** zaznacz grupę skrzydła w Outlinerze, naciśnij `Q` (Rotate), wybierz pionową oś (strzałka w górę / niebieska wg podpowiedzi narzędzia) i punkt na osi zawiasu, wpisz `90` i Enter. To obraca geometrię w rysunku (Ctrl+Z cofa).
- **Ograniczenie przepisu:** `PartSpec` to zawsze prostopadłościan wyrównany do osi (brak pola obrotu pojedynczej części); `copies[].turn` obraca tylko kopie o kąt w stopniach wokół Z. Dlatego otwarte na 90° skrzydła w przepisie to nowe współrzędne prostopadłościanów (`width: "y"`), a nie obrócona kopia. Do kątów innych niż 90° użyć Rotate w programie albo osobnego narzędzia.
- **Rendery:** `render` nie pokazuje ukrytych tagów w inny sposób niż zwykłą geometrię; do podglądu otwartego wnętrza potrzebny jest osobny model z obróconymi skrzydłami.

### Co piszą użytkownicy (GitHub, grudzień 2026)

- Dyskusja Q&A #34 „what is the best way to use tags” (7–9.12.2026): użytkownik **forsakenhug** opisuje tag jako „light switch” — grupę drzwi przypisać do tagu `Doors` i klikać oko w panelu Tags, żeby zobaczyć wnętrze bez usuwania czy przesuwania geometrii. Autor **FMastro** potwierdza i dodaje, że ukrycie tagu usuwa części także z listy cięć, diagramów i kontroli ruchu drewna, a w przykładowym domu z próbek WoodSketch drzwi są domyślnie ukryte. Prawy klik na tag daje „Select All Tagged”.
- Na liście planów (roadmap) są „SketchUp scenes and cameras”, ale nie ma animacji zawiasów; w zgłoszeniu #15 (edytowalne etapy montażu) animacja jest wspomniana jako coś „później”. W 0.2.21 i w changelogu 0.2.22 (repo main) nadal brak otwierania drzwi.
- **Camera → Walk** (mysz rozgląda, W A S D / strzałki chodzą, Shift szybciej, E/Q lub Page Up/Down pion, F lata, kółko zmienia prędkość, wpisana długość zmienia wysokość oczu) to tylko tryb chodzenia kamerą — nie otwiera drzwi, nie ma kolizji i nie zapisuje ścieżki.

### Animacja otwierania drzwi z klatek WoodSketch (poza programem)

WoodSketch nie animuje zawiasów, ale `.woodsketch` to tekstowy JSON (format 1), więc da się wygenerować klatki pośrednie i złożyć z nich animację:

1. **Struktura pliku:** `scene.root.instances` zawiera instancje grup (u nas definicje 16 i 17 = „Front lewy” i „Front prawy”, każda z dzieckiem-definicją 13/14 z 8 wierzchołkami płyty). `transform` to 12 liczb: 9 liczb macierzy 3×3 w układzie kolumnowym + 3 liczby przesunięcia **w calach** (mimo `"units": "millimeters"` w pliku).
2. **Obrót wokół zawiasu:** osie pionowe w świecie: lewa `(x=0, y=0)`, prawa `(x=1200 mm, y=0)`. Lewe skrzydło obracamy o `-θ` wokół Z, prawe o `+θ` (kąt dodatni = otwieranie na zewnątrz, w stronę −Y). Nowa macierz = `R · M`, nowe przesunięcie = `h + R·(t − h)` (h, t w calach; mm/25.4).
3. **Stałe kadrowanie:** `render` sam dopasowuje kamerę do granic rysunku (`Scene::bounds()`), więc otwierane drzwi zmieniałyby przybliżenie. Sztuczka: dopisać do definicji ukrytą grupę „kamera” z 8 wierzchołkami prostopadłościanu (np. x −20…1220, y −605…605, z 0…2400 mm) i instancję z `"hidden": true` w `scene.root.instances`. `bounds()` liczy też ukryte instancje (więc kadr jest stały), a renderer ich nie rysuje.
4. **Render klatek:** 19 pozycji co 5° (0…90°) przez `woodsketch-cli render ... --view iso --size 1400x1000 --no-axes`; każda klatka ~30–55 KB. Złożenie w MP4/GIF przez ffmpeg (np. 12 kl./s, pingpong: przód + odbicie).
5. **Efekt w repo:** `szafa/projekty/animacja/drzwi-000.png` … `drzwi-090.png`, `drzwi.mp4`, `drzwi.gif`; na stronie `szafa/programy/05-proba-szafy.html` suwak kąta (0–90°) i przycisk „Otwórz drzwi”/„Zamknij drzwi” podmieniają klatki przez JS. To nadal tylko renderowane klatki — sam WoodSketch nie odtwarza animacji i nie rusza zawiasów.

```powershell
$cli build szafa/projekty/szafa-probna-korpus.json -o szafa/projekty/szafa-probna-korpus.woodsketch
$cli render szafa/projekty/szafa-probna-korpus.woodsketch -o iso.png --view iso --size 1400x1000 --no-axes
$cli render szafa/projekty/szafa-probna-korpus.woodsketch -o front.png --view front --size 1000x1400 --no-axes
```
