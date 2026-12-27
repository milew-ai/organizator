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

Aktualny model to szafka 600×500×900 mm z **jednym frontem**, **blatem 28 mm** i **koszem kratowym na prowadnicach**:

- **korpus (3 płyty białe 18 mm + blat 28 mm):** boki 722×479×18 (x=0–18 i 582–600, y=18–497, z=150–872), dno 564×479×18 (x=18–582, y=18–497, z=150–168), blat laminowany 600×500×28 (x=0–600, y=0–500, z=872–900); plecy HDF 3 mm 722×600×3 (x=0–600, y=497–500, z=150–872). Brak półki — wnętrze na kosz.
- **front (1 płyta dębowa F1):** 596×718×18 mm, x=2–598, y=0–18, z=152–870; 2 mm szczelin z każdej strony. Głębokość z frontem i plecami to 500 mm, szerokość 600 mm, wysokość 900 mm (150 nóżki + 722 boki + 28 blat).
- **uchwyt (hardware, w grupie Front):** czarny pionowy drążek 300 mm (model 14×14×300 mm, x=552–566, y=−34 do −20, z=500–800) + 2 dystanse 20×20×16 mm (y=−20 do 0, z=540–556 i 744–760). Wystaje 34 mm przed front, więc głębokość całkowita modelu to 534 mm (summary: ~21" deep).
- **nóżki (4 szt., hardware):** Hettich czarne 40×40×150–165 mm; w modelu 40×40×150 mm na x=40–80 i 520–560, y=55–95 (przód) i 420–460 (tył); tag `Nóżki`.
- **prowadnice (2 szt., hardware):** teleskopowe 450 mm, model 450×18×45 mm na x=20–38 i 562–580, y=35–485, z=180–225; tag/grupa `Prowadnice`.
- **kosz kratowy (hardware, 82 pręty 6 mm):** 530×420×520 mm, x=35–565, y=55–475, z=225–745 (dno 57 mm nad dnem szafki, 127 mm pod blatem); tag/grupa `Kosz`. Kosz jest w modelu rozbity na pręty (82 pozycje hardware), żeby był widoczny na renderze; na liście zakupowej to 1 komplet kosza.
- materiały na arkuszach 2800×2070 mm, rzaz 3 mm; 2 złącza na kołki 8×30 mm (po 2 na styk: dno z oboma bokami — razem 4 kołki). Walidacja: bez błędów, `summary`: `Wood movement: no conflicts`, `movement`: `No solid-wood parts.` Zawiasy (poza modelem zalecane 4 szt. 110–120°), okleina krawędzi i kątowniki do ściany są poza modelem.

W pliku `.woodsketch` (format 1, tekstowy JSON) tagi wyglądają tak: `{"name":"Drzwi","visible":true,"folder":true}`, `{"name":"Front","visible":true,"parent":0}`, `{"name":"Blat","visible":true}`, `{"name":"Nóżki","visible":true}`, `{"name":"Kosz","visible":true}`, `{"name":"Prowadnice","visible":true}`; instancje grup mają odpowiednie `"tag"`, a definicja `Front` ma `moves: true`. `select --tag Drzwi` zwraca pojedynczy `Front`, `select --tag Kosz` grupę kosza, `select --tag "Nóżki"` grupę nóżek. `render` nie rysuje geometrii z ukrytego tagu.

## Drzwi, tagi (warstwy) i „otwieranie” w GUI

### Ścieżka w menu (potwierdzone w aplikacji 27.12.2026)

- Pasek menu: **File · Edit · View · Camera · Draw · Tools · Window · Help**.
- **Window → Default Tray → Tags** — checkbox włącza panel Tags (i pokazuje tray). Podmenu **Default Tray** zawiera: Show Tray, Board, Entity Info, Joinery, Sizes, Edge Profile, Templates, Materials, Tags, Outliner, Shadows, a pod separatorami Show All Panels, Hide All Panels, Automatic. Menu **Window** zawiera też Cut List i Model Info.
- **Menu Tools nie zawiera Default Tray ani Tags** — ma tylko Select (Space), Eraser (E), Paint Bucket (B), Move (M), Rotate (Q), Scale (S), Push/Pull (P), Offset (F), Tape Measure (T), Protractor, Dimension, Text, Axes, Reset Axes, 3D Text..., Cut List... . Wcześniejsza notatka „Tools → Default Tray → Tags” była błędna.
- Panel **Tags** (sprawdzone na modelu z warstwami): wiersz „Untagged” z nieaktywnym okiem; gdy są foldery, w nagłówku są ikony zwijania/rozwijania wszystkich folderów, „Add a folder” (folder z plusem) i „Add a tag” (`+`). Wiersz folderu ma caret, oko, ikonę folderu i nazwę; dzieci są wcięte i mają własne oko oraz kosz. Dwuklik na nazwie zmienia nazwę; prawy klik daje **Select All Tagged** i **Move to** (przeniesienie do folderu); wiersz można też przeciągnąć na folder. Prawy klik na „Untagged” daje Select All Untagged.
- **Przypisywanie tagu:** zaznacz grupę/komponent w Outlinerze, a potem w **Entity Info** wybierz tag z listy (środowisko pokazuje ścieżkę `Drzwi / Front`). Tag przypisuje się do całej grupy/komponentu, nigdy do pojedynczych ścian/krawędzi; folderów nie da się przypisać.
- **Ukrywanie (sprawdzone w GUI 27.12.2026 na poprzednim modelu z dwoma skrzydłami; aktualny model ma jeden front):** oko przy folderze **Drzwi** ukrywa cały front (nawet gdy folder jest zwinięty) — w widoku zostaje korpus z blatem, koszem i nóżkami; w Outlinerze grupy dostają dopisek `(hidden)`, a tytuł okna gwiazdkę (niezapisana zmiana). Drugie kliknięcie w to samo oko przywraca front. Oko przy tagach **Kosz**, **Prowadnice**, **Blat** i **Nóżki** ukrywa odpowiednie grupy. Ukrycie tagu usuwa część także z listy cięć, diagramów i kontroli ruchu drewna; po pokazaniu wraca. Stan widoczności i zwinięcia folderów zapisuje się w pliku.

### Brak animacji i GitHub (grudzień 2026)

- **Brak animacji otwierania drzwi w WoodSketch 0.2.21:** `moves: true` tylko wyłącza grupę z kontroli pracy drewna; nie ma zawiasów, klatek ani osi obrotu. `Camera → Walk` to tylko tryb chodzenia kamerą (nie otwiera drzwi, bez kolizji, nie zapisuje ścieżki).
- **Ręczne otwarcie:** zaznacz grupę skrzydła w Outlinerze, naciśnij `Q` (Rotate), wybierz pionową oś i punkt na osi zawiasu, wpisz kąt (np. `90`) i Enter; `Ctrl+Z` cofa.
- **Co piszą użytkownicy:** dyskusja Q&A #34 „what is the best way to use tags” (7–9.12.2026): użytkownik **forsakenhug** opisuje tag jako „light switch” — grupę drzwi przypisać do tagu `Doors` i klikać oko w panelu Tags, żeby zobaczyć wnętrze bez usuwania czy przesuwania geometrii. Autor **FMastro** potwierdza i dodaje, że ukrycie tagu usuwa części z listy cięć, diagramów i kontroli ruchu drewna; w przykładowym domu z próbek WoodSketch drzwi są domyślnie ukryte. Na liście planów są „SketchUp scenes and cameras”, ale nie ma animacji zawiasów; w zgłoszeniu #15 animacja jest wspomniana jako możliwa „później”. Changelog 0.2.22 też nie dodaje otwierania drzwi.
- **Animacja poza programem (usunięta):** `.woodsketch` to JSON, więc w poprzednim modelu 1200×2400 dało się obrócić transformy skrzydeł wokół osi zawiasów (x = 0 i x = 1200 mm, y = 0), wyrenderować klatki przez CLI i złożyć MP4/GIF. Takie klatki, film GIF/MP4 i odtwarzacz na stronie zostały usunięte 27.12.2026. W repo zostaje jeden aktualny model szafki i **dwie** wymagane wizualizacje PNG: front otwarty na bok z koszem oraz front zamknięty. Otwartą wizualizację generuje się z kopii JSON: grupa `Front` jest obracana o 100° wokół pionowej osi zawiasu w punkcie x = 2 mm, y = 0 (pivot), a grupa `Kosz` przesuwana o 170 mm do przodu (−Y), żeby pokazać wysuw na prowadnicach. Transformy w JSON są kolumnowe 3×3 + translacja w calach; obrót wokół pivota: `A' = R·A`, `t' = p + R·(t − p)`. Sam plik `.woodsketch` pozostaje zamknięty z koszem w środku.

```powershell
$cli = "$env:LOCALAPPDATA\WoodSketch\current\woodsketch-cli.exe"
& $cli build szafa/projekty/szafka-lazienkowa/szafka-lazienkowa-600x500x900.json -o szafa/projekty/szafka-lazienkowa/szafka-lazienkowa-600x500x900.woodsketch
& $cli render szafa/projekty/szafka-lazienkowa/szafka-lazienkowa-600x500x900.woodsketch -o szafa/projekty/szafka-lazienkowa/szafka-lazienkowa-600x500x900-zamknieta.png --view iso --size 1400x1000 --no-axes
& $cli render <kopia-z-otwartym-frontem-i-koszem>.woodsketch -o szafa/projekty/szafka-lazienkowa/szafka-lazienkowa-600x500x900-otwarta.png --view iso --size 1400x1000 --no-axes
& $cli select szafa/projekty/szafka-lazienkowa/szafka-lazienkowa-600x500x900.woodsketch --tag Drzwi
```
