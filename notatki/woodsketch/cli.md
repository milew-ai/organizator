# WoodSketch — CLI (`woodsketch-cli`), przepis projektu i interfejs

Stan: 27.12.2026, WoodSketch 0.2.21. Odkryte przy rysowaniu szafki łazienkowej i wcześniejszej szafy próbnej; ścieżki menu i działanie tagów potwierdzone w aplikacji.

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
& $cli select model.woodsketch --tag Drzwi    # zaznacz wszystko z tagiem/folderem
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
- `"groups"`: grupuje części (np. cały korpus w jednej grupie); grupa może mieć `"moves": true` (drzwi/szuflada) i `"tag"`.
- `"tags"`: lista tagów; `{ "name": "Drzwi", "folder": true }` tworzy folder, `{ "name": "Front", "inside": "Drzwi" }` tag w folderze, `hidden: true` ukrywa na start. Folderów nie da się przypisać do obiektu — tylko zwykłe tagi.
- `"templates"`: gotowe szablony `cabinet`, `table`, `door`, `drawer`, `face_frame` (parametry w `sizes`). Szablon `cabinet` buduje boki, górę, dno, półki i plecy; nie robi sam z siebie cokołu ani przegrody.

## Pułapki (sprawdzone)

1. **CLI pokazuje wymiary w calach**, nawet gdy przepis ma `"units": "mm"` — `summary` i `cutlist --csv` wypisują cale/ułamki (np. `94 1/2"` = 2400 mm, `0.7087` = 18 mm). Nie zmieniło tego `"units": "millimeters"` w `%APPDATA%\WoodSketch\data\app.ron`. Przeliczać ręcznie: mm = cale × 25,4 (albo wpisywać i czytać wymiary z przepisu).
2. **Arytmetyka w parametrach sprawiła kłopot** w 0.2.21: przepis z `parameters` (`width` 1200, `board` 18) i wyrażeniem `"width - 2*board"` dał złe długości (np. 1198,58 zamiast 1164; `"height - plinth - 2*board"` dało 2318,58 zamiast 2284). Najprawdopodobniej mnożenie w wyrażeniach miesza jednostki. Bezpieczniej wpisywać **jawne liczby** i po zbudowaniu sprawdzić `summary`/`cutlist`; jeśli używać parametrów, weryfikować każdą część.
3. **Brak pliku wyniku, gdy walidacja zgłosi błędy** — `build` nie zapisze `.woodsketch`, dopóki wszystkie błędy (np. „doesn't touch”) nie znikną. Komunikaty podają indeks `joints[i]` i nazwy części.
4. **Render** wymaga pliku `.woodsketch` (albo przepisu); `--no-axes` usuwa osie, `--view front|iso|top|right`, `--size szer×wys`, `--fit 0.9`.
5. **Otwarcie w aplikacji**: plik `.woodsketch` otwiera się w WoodSketch przez File → Open. Według `guide` aplikacja obserwuje otwarty plik i przeładowuje zmiany zapisane przez MCP/CLI (mechanizmu nie sprawdzałem w GUI).
6. **`summary` pokazuje wymiary calowe**, a nazwy materiałów i części zostają z przepisu. `summary` przy modelu z samych płyt wypisuje `Wood movement: no conflicts`, a osobne polecenie `movement` — `No solid-wood parts.` (w aktualnej szafce front jest płytą dębową, nie litym drewnem konstrukcyjnym).
7. **Ograniczenie przepisu:** `PartSpec` to zawsze prostopadłościan wyrównany do osi (brak pola obrotu pojedynczej części); `copies[].turn` obraca tylko kopie o kąt w stopniach wokół Z. Do kątów innych niż 90° użyć Rotate w programie albo osobnego narzędzia.

## Jedyny rysunek szafki w repo

Stan po zmianie 27.12.2026: w `szafa/projekty/szafka-lazienkowa/` jest **jeden** aktualny rysunek — `szafka-lazienkowa-600x500x900.woodsketch` — i **dwie** wymagane wizualizacje PNG (zasada w `szafa/projekty/szafka-lazienkowa/AGENTS.md`). Poprzedni model próbny 1200×2400 z drzwiami na warstwach został usunięty; jego obliczenia testowe zostały na stronie `szafa/programy/05-proba-szafy.html`.

- przepis: `szafa/projekty/szafka-lazienkowa/szafka-lazienkowa-600x500x900.json`
- model: `szafa/projekty/szafka-lazienkowa/szafka-lazienkowa-600x500x900.woodsketch`
- wizualizacja z otwartym frontem i wysuniętym koszem: `szafa/projekty/szafka-lazienkowa/szafka-lazienkowa-600x500x900-otwarta.png`
- wizualizacja z zamkniętym frontem: `szafa/projekty/szafka-lazienkowa/szafka-lazienkowa-600x500x900-zamknieta.png`

Aktualny model to szafka 600×500×900 mm z **jednym frontem przymocowanym do wysuwanego kosza REJS 60**, **blatem 28 mm** i **poziomym uchwytem**:

- **korpus (3 płyty białe 18 mm + blat 28 mm):** boki 722×479×18 (x=0–18 i 582–600, y=18–497, z=150–872), dno 564×479×18 (x=18–582, y=18–497, z=150–168), blat laminowany 600×500×28 (x=0–600, y=0–500, z=872–900); plecy HDF 3 mm 722×600×3 (x=0–600, y=497–500, z=150–872). Brak półki — wnętrze 564×479×704 mm na kosz.
- **front (1 płyta dębowa F1):** 596×718×18 mm, x=2–598, y=0–18, z=152–870; 2 mm szczelin z każdej strony. Głębokość z frontem i plecami to 500 mm, szerokość 600 mm, wysokość 900 mm (150 nóżki + 722 boki + 28 blat). Bez zawiasów — przykręcony do dwóch mocowań kosza M1/M2 (x=46–66 i 534–554, y=18–45, z=218–673).
- **uchwyt (hardware, w grupie Front):** czarny poziomy drążek 300 mm (model 14×14×300 mm, x=150–450, y=−34 do −20, z=752–766) + 2 dystanse 20×20×16 mm (x=169–189 i 411–431, y=−20 do 0, z=751–767). Wystaje 34 mm przed front, więc głębokość całkowita modelu to 534 mm (summary: ~21" deep).
- **nóżki (4 szt., hardware):** Hettich czarne 40×40×150–165 mm; w modelu 40×40×150 mm na x=40–80 i 520–560, y=55–95 (przód) i 420–460 (tył); tag `Nóżki`.
- **prowadnice dolne (2 szt., hardware):** w zestawie REJS 60, 450 mm z pełnym wysuwem i cichym domykiem, model 450×18×45 mm na dnie szafki, x=20–38 i 562–580, y=35–485, z=168–213; tag/grupa `Prowadnice`.
- **kosz kratowy REJS 60 (hardware, 86 prętów 6 mm):** 524×435×455 mm, x=38–562, y=45–480, z=218–673 (dno 50 mm nad dnem szafki, 199 mm pod blatem); tag/grupa `Kosz`. Kosz jest w modelu rozbity na pręty (86 pozycji hardware), żeby był widoczny na renderze; na liście zakupowej to 1 komplet REJS 60.
- **mocowania frontu (2 szt., hardware):** w zestawie REJS 60; w modelu 455×20×27 mm przy x=46–66 i 534–554, y=18–45, z=218–673; w grupie `Front`. Razem 103 części.
- materiały na arkuszach 2800×2070 mm, rzaz 3 mm; 2 złącza na kołki 8×30 mm (po 2 na styk: dno z oboma bokami — razem 4 kołki). Walidacja: bez błędów, `summary`: `Wood movement: no conflicts`, `movement`: `No solid-wood parts.` Okleina krawędzi i kątowniki do ściany są poza modelem.

W pliku `.woodsketch` (format 1, tekstowy JSON) tagi wyglądają tak: `{"name":"Front","visible":true}`, `{"name":"Blat","visible":true}`, `{"name":"Nóżki","visible":true}`, `{"name":"Kosz","visible":true}`, `{"name":"Prowadnice","visible":true}`; instancje grup mają odpowiednie `"tag"`, a definicje `Front` i `Kosz` mają `moves: true`. `select --tag Front` zwraca grupę frontu z uchwytem i mocowaniami, `select --tag Kosz` grupę kosza, `select --tag "Nóżki"` grupę nóżek. `render` nie rysuje geometrii z ukrytego tagu.

## Drzwi, tagi (warstwy) i „otwieranie” w GUI

### Ścieżka w menu (potwierdzone w aplikacji 27.12.2026)

- Pasek menu: **File · Edit · View · Camera · Draw · Tools · Window · Help**.
- **Window → Default Tray → Tags** — checkbox włącza panel Tags (i pokazuje tray). Podmenu **Default Tray** zawiera: Show Tray, Board, Entity Info, Joinery, Sizes, Edge Profile, Templates, Materials, Tags, Outliner, Shadows, a pod separatorami Show All Panels, Hide All Panels, Automatic. Menu **Window** zawiera też Cut List i Model Info.
- **Menu Tools nie zawiera Default Tray ani Tags** — ma tylko Select (Space), Eraser (E), Paint Bucket (B), Move (M), Rotate (Q), Scale (S), Push/Pull (P), Offset (F), Tape Measure (T), Protractor, Dimension, Text, Axes, Reset Axes, 3D Text..., Cut List... . Wcześniejsza notatka „Tools → Default Tray → Tags” była błędna.
- Panel **Tags** (sprawdzone na modelu z warstwami): wiersz „Untagged” z nieaktywnym okiem; gdy są foldery, w nagłówku są ikony zwijania/rozwijania wszystkich folderów, „Add a folder” (folder z plusem) i „Add a tag” (`+`). Wiersz folderu ma caret, oko, ikonę folderu i nazwę; dzieci są wcięte i mają własne oko oraz kosz. Dwuklik na nazwie zmienia nazwę; prawy klik daje **Select All Tagged** i **Move to** (przeniesienie do folderu); wiersz można też przeciągnąć na folder. Prawy klik na „Untagged” daje Select All Untagged.
- **Przypisywanie tagu:** zaznacz grupę/komponent w Outlinerze, a potem w **Entity Info** wybierz tag z listy (środowisko pokazuje ścieżkę `Drzwi / Front` na modelu z folderami). Tag przypisuje się do całej grupy/komponentu, nigdy do pojedynczych ścian/krawędzi; folderów nie da się przypisać.
- **Ukrywanie (sprawdzone w GUI 27.12.2026; aktualny model nie ma folderu Drzwi):** oko przy tagu **Front** ukrywa front razem z uchwytem i mocowaniami M1/M2 — w widoku zostaje korpus z blatem, koszem i nóżkami; w Outlinerze grupy dostają dopisek `(hidden)`, a tytuł okna gwiazdkę (niezapisana zmiana). Drugie kliknięcie w to samo oko przywraca front. Oko przy tagach **Kosz**, **Prowadnice**, **Blat** i **Nóżki** ukrywa odpowiednie grupy. Ukrycie tagu usuwa część także z listy cięć, diagramów i kontroli ruchu drewna; po pokazaniu wraca. Stan widoczności i zwinięcia folderów zapisuje się w pliku.

### Brak animacji i GitHub (grudzień 2026)

- **Brak animacji w WoodSketch 0.2.21:** `moves: true` tylko wyłącza grupę z kontroli pracy drewna; nie ma zawiasów, klatek ani osi obrotu. `Camera → Walk` to tylko tryb chodzenia kamerą (bez kolizji, nie zapisuje ścieżki).
- **Ręczne wysunięcie:** zaznacz grupy `Front` i `Kosz` w Outlinerze, naciśnij `M` (Move), wskaż kierunek do przodu (−Y) i wpisz odległość (np. `400`) Enter; `Ctrl+Z` cofa.
- **Co piszą użytkownicy:** dyskusja Q&A #34 „what is the best way to use tags” (7–9.12.2026): użytkownik **forsakenhug** opisuje tag jako „light switch” — grupę drzwi przypisać do tagu `Doors` i klikać oko w panelu Tags, żeby zobaczyć wnętrze bez usuwania czy przesuwania geometrii. Autor **FMastro** potwierdza i dodaje, że ukrycie tagu usuwa części z listy cięć, diagramów i kontroli ruchu drewna; w przykładowym domu z próbek WoodSketch drzwi są domyślnie ukryte. Na liście planów są „SketchUp scenes and cameras”, ale nie ma animacji zawiasów; w zgłoszeniu #15 animacja jest wspomniana jako możliwa „później”. Changelog 0.2.22 też nie dodaje otwierania drzwi.
- **Wysunięcie poza programem (render otwarty):** `.woodsketch` to JSON, więc w kopii modelu przesuwa się transformy grup `Front` i `Kosz` o 400 mm do przodu (−Y), bez obrotu. Transformy w JSON są kolumnowe 3×3 + translacja w calach; przesunięcie zmienia tylko translację `t' = t − (400/25,4, 0, 0)`. Sam plik `.woodsketch` w repo pozostaje zamknięty z koszem w środku. W repo są **dwie** wymagane wizualizacje PNG: front wysunięty z koszem oraz front zamknięty.

```powershell
$cli = "$env:LOCALAPPDATA\WoodSketch\current\woodsketch-cli.exe"
& $cli build szafa/projekty/szafka-lazienkowa/szafka-lazienkowa-600x500x900.json -o szafa/projekty/szafka-lazienkowa/szafka-lazienkowa-600x500x900.woodsketch
& $cli render szafa/projekty/szafka-lazienkowa/szafka-lazienkowa-600x500x900.woodsketch -o szafa/projekty/szafka-lazienkowa/szafka-lazienkowa-600x500x900-zamknieta.png --view iso --size 1400x1000 --no-axes
& $cli render <kopia-z-frontem-i-koszem-wysunietymi-o-400-mm>.woodsketch -o szafa/projekty/szafka-lazienkowa/szafka-lazienkowa-600x500x900-otwarta.png --view iso --size 1400x1000 --no-axes
& $cli select szafa/projekty/szafka-lazienkowa/szafka-lazienkowa-600x500x900.woodsketch --tag Front
```
