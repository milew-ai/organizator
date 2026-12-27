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
- `"tags"`: lista tagów; `{ "name": "Drzwi", "folder": true }` tworzy folder, `{ "name": "Front lewy", "inside": "Drzwi" }` tag w folderze, `hidden: true` ukrywa na start. Folderów nie da się przypisać do obiektu — tylko zwykłe tagi.
- `"templates"`: gotowe szablony `cabinet`, `table`, `door`, `drawer`, `face_frame` (parametry w `sizes`). Szablon `cabinet` buduje boki, górę, dno, półki i plecy; nie robi sam z siebie cokołu ani przegrody.

## Pułapki (sprawdzone)

1. **CLI pokazuje wymiary w calach**, nawet gdy przepis ma `"units": "mm"` — `summary` i `cutlist --csv` wypisują cale/ułamki (np. `94 1/2"` = 2400 mm, `0.7087` = 18 mm). Nie zmieniło tego `"units": "millimeters"` w `%APPDATA%\WoodSketch\data\app.ron`. Przeliczać ręcznie: mm = cale × 25,4 (albo wpisywać i czytać wymiary z przepisu).
2. **Arytmetyka w parametrach sprawiła kłopot** w 0.2.21: przepis z `parameters` (`width` 1200, `board` 18) i wyrażeniem `"width - 2*board"` dał złe długości (np. 1198,58 zamiast 1164; `"height - plinth - 2*board"` dało 2318,58 zamiast 2284). Najprawdopodobniej mnożenie w wyrażeniach miesza jednostki. Bezpieczniej wpisywać **jawne liczby** i po zbudowaniu sprawdzić `summary`/`cutlist`; jeśli używać parametrów, weryfikować każdą część.
3. **Brak pliku wyniku, gdy walidacja zgłosi błędy** — `build` nie zapisze `.woodsketch`, dopóki wszystkie błędy (np. „doesn't touch”) nie znikną. Komunikaty podają indeks `joints[i]` i nazwy części.
4. **Render** wymaga pliku `.woodsketch` (albo przepisu); `--no-axes` usuwa osie, `--view front|iso|top|right`, `--size szer×wys`, `--fit 0.9`.
5. **Otwarcie w aplikacji**: plik `.woodsketch` otwiera się w WoodSketch przez File → Open. Według `guide` aplikacja obserwuje otwarty plik i przeładowuje zmiany zapisane przez MCP/CLI (mechanizmu nie sprawdzałem w GUI).
6. **`summary` pokazuje wymiary calowe**, a nazwy materiałów i części zostają z przepisu. `movement` przy samych płytach drzewnych wypisuje „No solid-wood parts.”
7. **Ograniczenie przepisu:** `PartSpec` to zawsze prostopadłościan wyrównany do osi (brak pola obrotu pojedynczej części); `copies[].turn` obraca tylko kopie o kąt w stopniach wokół Z. Do kątów innych niż 90° użyć Rotate w programie albo osobnego narzędzia.

## Jedyny rysunek szafki w repo

Stan po porządkach 27.12.2026: w `szafa/projekty/szafka-lazienkowa/` jest **jeden** aktualny rysunek — `szafka-lazienkowa-600x500x900.woodsketch` — i **dwie** wizualizacje PNG (zasada w `szafa/projekty/szafka-lazienkowa/AGENTS.md`). Poprzedni model próbny 1200×2400 z drzwiami na warstwach został usunięty; jego obliczenia testowe zostały na stronie `szafa/programy/05-proba-szafy.html`.

- przepis: `szafa/projekty/szafka-lazienkowa/szafka-lazienkowa-600x500x900.json`
- model: `szafa/projekty/szafka-lazienkowa/szafka-lazienkowa-600x500x900.woodsketch`
- wizualizacja z otwartymi drzwiami: `szafa/projekty/szafka-lazienkowa/szafka-lazienkowa-600x500x900-otwarta.png`
- wizualizacja z zamkniętymi drzwiami: `szafa/projekty/szafka-lazienkowa/szafka-lazienkowa-600x500x900-zamknieta.png`

Model szafki łazienkowej 600×500×900 mm (wymiary z drzwiami i nóżkami) ma 8 płyt + 4 nóżki:

- **korpus (5 płyt białych 18 mm):** boki 750×479×18, dno i góra 564×479×18 (między bokami, dno na z=150), półka 562×450×18 (ruchoma, na z=516–534); plecy HDF 3 mm 750×600×3 na tyle (y=497–500);
- **fronty (2 płyty dębowe F1/F2):** 746×297×18 mm nakładane na przód korpusu (y=0–18 mm; lewy x=2–299, prawy x=301–598; z=152–898). Głębokość całkowita z drzwiami i plecami to 500 mm, szerokość 600 mm, wysokość 900 mm z nóżkami;
- **nóżki (4 szt., hardware):** Hettich czarne 40×40×150–165 mm; w modelu 40×40×150 mm na x=40–80 i 520–560, y=55–95 (przód) i 420–460 (tył); tag `Nóżki`;
- materiały na arkuszach 2800×2070 mm, rzaz 3 mm; 4 złącza na kołki 8×30 mm (po 2 na styk: dno i góra z oboma bokami); półka i plecy bez połączeń w modelu. Walidacja i `movement`: bez błędów. Zawiasy, uchwyty i okleina krawędzi są poza modelem.

W pliku `.woodsketch` (format 1, tekstowy JSON) tagi wyglądają tak: `{"name":"Drzwi","visible":true,"folder":true}`, `{"name":"Front lewy","visible":true,"parent":0}`, `{"name":"Front prawy","visible":true,"parent":0}`, `{"name":"Nóżki","visible":true}`; instancje grup mają odpowiednie `"tag"`, a definicje skrzydeł `moves: true`. `select --tag Drzwi` zwraca oba skrzydła, `select --tag "Front lewy"` tylko lewe, `select --tag "Nóżki"` grupę nóżek. `render` nie rysuje geometrii z ukrytego tagu.

## Drzwi, tagi (warstwy) i „otwieranie” w GUI

### Ścieżka w menu (potwierdzone w aplikacji 27.12.2026)

- Pasek menu: **File · Edit · View · Camera · Draw · Tools · Window · Help**.
- **Window → Default Tray → Tags** — checkbox włącza panel Tags (i pokazuje tray). Podmenu **Default Tray** zawiera: Show Tray, Board, Entity Info, Joinery, Sizes, Edge Profile, Templates, Materials, Tags, Outliner, Shadows, a pod separatorami Show All Panels, Hide All Panels, Automatic. Menu **Window** zawiera też Cut List i Model Info.
- **Menu Tools nie zawiera Default Tray ani Tags** — ma tylko Select (Space), Eraser (E), Paint Bucket (B), Move (M), Rotate (Q), Scale (S), Push/Pull (P), Offset (F), Tape Measure (T), Protractor, Dimension, Text, Axes, Reset Axes, 3D Text..., Cut List... . Wcześniejsza notatka „Tools → Default Tray → Tags” była błędna.
- Panel **Tags** (sprawdzone na modelu z warstwami): wiersz „Untagged” z nieaktywnym okiem; gdy są foldery, w nagłówku są ikony zwijania/rozwijania wszystkich folderów, „Add a folder” (folder z plusem) i „Add a tag” (`+`). Wiersz folderu ma caret, oko, ikonę folderu i nazwę; dzieci są wcięte i mają własne oko oraz kosz. Dwuklik na nazwie zmienia nazwę; prawy klik daje **Select All Tagged** i **Move to** (przeniesienie do folderu); wiersz można też przeciągnąć na folder. Prawy klik na „Untagged” daje Select All Untagged.
- **Przypisywanie tagu:** zaznacz grupę/komponent w Outlinerze, a potem w **Entity Info** wybierz tag z listy (środowisko pokazuje ścieżkę `Drzwi / Front lewy`). Tag przypisuje się do całej grupy/komponentu, nigdy do pojedynczych ścian/krawędzi; folderów nie da się przypisać.
- **Ukrywanie (sprawdzone w GUI 27.12.2026):** oko przy folderze **Drzwi** ukrywa oba skrzydła (nawet gdy folder jest zwinięty) — w widoku zostaje korpus z półkami i przegrodą; w Outlinerze grupy dostają dopisek `(hidden)`, a tytuł okna gwiazdkę (niezapisana zmiana). Drugie kliknięcie w to samo oko przywraca skrzydła. Oko przy pojedynczym tagu ukrywa tylko dane skrzydło. Ukrycie tagu usuwa część także z listy cięć, diagramów i kontroli ruchu drewna; po pokazaniu wraca. Stan widoczności i zwinięcia folderów zapisuje się w pliku.

### Brak animacji i GitHub (grudzień 2026)

- **Brak animacji otwierania drzwi w WoodSketch 0.2.21:** `moves: true` tylko wyłącza grupę z kontroli pracy drewna; nie ma zawiasów, klatek ani osi obrotu. `Camera → Walk` to tylko tryb chodzenia kamerą (nie otwiera drzwi, bez kolizji, nie zapisuje ścieżki).
- **Ręczne otwarcie:** zaznacz grupę skrzydła w Outlinerze, naciśnij `Q` (Rotate), wybierz pionową oś i punkt na osi zawiasu, wpisz kąt (np. `90`) i Enter; `Ctrl+Z` cofa.
- **Co piszą użytkownicy:** dyskusja Q&A #34 „what is the best way to use tags” (7–9.12.2026): użytkownik **forsakenhug** opisuje tag jako „light switch” — grupę drzwi przypisać do tagu `Doors` i klikać oko w panelu Tags, żeby zobaczyć wnętrze bez usuwania czy przesuwania geometrii. Autor **FMastro** potwierdza i dodaje, że ukrycie tagu usuwa części z listy cięć, diagramów i kontroli ruchu drewna; w przykładowym domu z próbek WoodSketch drzwi są domyślnie ukryte. Na liście planów są „SketchUp scenes and cameras”, ale nie ma animacji zawiasów; w zgłoszeniu #15 animacja jest wspomniana jako możliwa „później”. Changelog 0.2.22 też nie dodaje otwierania drzwi.
- **Animacja poza programem (usunięta):** `.woodsketch` to JSON, więc w poprzednim modelu 1200×2400 dało się obrócić transformy skrzydeł wokół osi zawiasów (x = 0 i x = 1200 mm, y = 0), wyrenderować klatki przez CLI i złożyć MP4/GIF. Takie klatki, film GIF/MP4 i odtwarzacz na stronie zostały usunięte 27.12.2026. W repo zostaje jeden aktualny model szafki i **dwie** wymagane wizualizacje PNG: drzwi otwarte na boki oraz drzwi zamknięte. Otwartą wizualizację generuje się z kopii JSON z obróconymi skrzydłami o 100° wokół zawiasów (lewy x = 2 mm, prawy x = 598 mm, y = 0, z = 152 mm); sam plik `.woodsketch` pozostaje zamknięty.

```powershell
$cli = "$env:LOCALAPPDATA\WoodSketch\current\woodsketch-cli.exe"
& $cli build szafa/projekty/szafka-lazienkowa/szafka-lazienkowa-600x500x900.json -o szafa/projekty/szafka-lazienkowa/szafka-lazienkowa-600x500x900.woodsketch
& $cli render szafa/projekty/szafka-lazienkowa/szafka-lazienkowa-600x500x900.woodsketch -o szafa/projekty/szafka-lazienkowa/szafka-lazienkowa-600x500x900-zamknieta.png --view iso --size 1400x1000 --no-axes
& $cli render <kopia-z-otwartymi-drzwiami>.woodsketch -o szafa/projekty/szafka-lazienkowa/szafka-lazienkowa-600x500x900-otwarta.png --view iso --size 1400x1000 --no-axes
& $cli select szafa/projekty/szafka-lazienkowa/szafka-lazienkowa-600x500x900.woodsketch --tag Drzwi
```
