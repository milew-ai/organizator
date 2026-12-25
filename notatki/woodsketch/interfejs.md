# WoodSketch — interfejs

Stan: 25.12.2026, nowy pusty model „Untitled - WoodSketch”, okno zmaksymalizowane.

## Rozdzielczość i współrzędne

- Fizyczny ekran: **1920×1080** (skalowanie Windows 125%). Wszystkie współrzędne poniżej podano w pikselach fizycznych 1920×1080.
- Pasek tytułu: y ≈ 0–18. Pasek menu: y ≈ 20–52 (kliknięcie w y ≈ 38–43).
- Pasek narzędzi poziomy: y ≈ 62–100 (ikony w y ≈ 81).
- Obszar widoku 3D: od x ≈ 104 do x ≈ 1608 (gdy otwarty jest prawy panel Default Tray), y od ≈ 100 do ≈ 985.
- Pasek statusu: y ≈ 986–1002. Pole „Dimensions”: prawy dolny róg (x ≈ 1700–1910, y ≈ 990–1015).

## Pasek menu (y ≈ 38–43)

Kolejność: **File · Edit · View · Camera · Draw · Tools · Window · Help**

Przybliżone środki (x, fizyczne 1920): File ≈ 28, Edit ≈ 83, View ≈ 140, Camera ≈ 197, Draw ≈ 255, Tools ≈ 333, Window ≈ 415, Help ≈ 495.
Sprawdzone kliknięcia: **Draw ≈ (255, 43)**, **Tools ≈ (333, 43)** (wcześniej testowane w skali 1536: 204 i 266).

### Menu Draw

| Pozycja | Skrót |
|---|---|
| Line | L |
| Arc | A |
| Center Arc | — |
| 3-Point Arc | — |
| Pie | — |
| Rectangle | R |
| Rotated Rectangle | — |
| Circle | C |
| Polygon | — |
| Board | W |

Pozycje w menu Draw (skala 1536, y): Line 73, Arc 99, Center Arc 125, 3-Point Arc 151, Pie 177, Rectangle 203, Rotated Rectangle 229, Circle 255, Polygon 281, Board 310 (w 1920: ×1,25).

### Menu Tools

| Pozycja | Uwagi |
|---|---|
| Default Tray ▸ | podmenu: ☑ Show Tray, ☐ Board, ☑ Entity Info, ☐ Joinery, ☐ Sizes, ☐ Edge Profile, ☑ Templates, ☑ Materials, ☑ Tags, ☑ Outliner, ☑ Shadows, Show All Panels, Hide All Panels, Automatic |
| Cut List | |
| Model Info | |

### Prawy panel — Default Tray (po włączeniu)

Sekcje (zwijane, z ikonami pomocy „?” i zamknięcia „×”):
- **Board** — „Material: Pick a material ▾”
- **Entity Info** — na starcie „Nothing selected.”
- **Templates** — zwinięta
- **Materials** — „No material (default)”, przycisk „+”, tekst: „No materials yet. Click + to add one, like Red Oak or Plywood.”
- **Tags** — „Untagged”, przycisk „+”
- **Outliner** — „Model”, „No groups or components yet.”, przyciski **Group**, **Component**, **Explode**, checkbox ☑ **Auto-group new boards**
- **Shadows** — zwinięta

## Pasek narzędzi poziomy (y ≈ 81)

Od lewej (x ≈): 30 Nowy, 72 Otwórz, 114 Zapisz (tooltip: „Save (Ctrl+S)”), | 171 Cofnij, 214 Ponów, | 269 Dopasuj widok (ikona ramki), **Iso** (307), **Top** (345), **Front** (394), **Right** (451), | 512 ikona paneli/tray.

## Pasek narzędzi pionowy (lewa krawędź, dwie kolumny: x ≈ 31 i x ≈ 74)

Widoczne ikony (od góry, do dokładnego zmapowania tooltipami):
- rząd 1 (y≈126): strzałka **Select** (aktywna na starcie, highlighted), gumka/coś (druga kolumna)
- rząd 2 (y≈169): ikona „wiadro/kubełek” (druga kolumna?)
- rząd 3 (y≈219): linia (kropki połączone), druga kolumna: łuk
- rząd 4 (y≈265): okrąg/półkole, druga kolumna: strzałka obrotu
- rząd 5 (y≈310): **Rectangle** (ikona prostokąta, podświetla się po R), druga kolumna: ?
- rząd 6 (y≈353): romb, druga kolumna: okrąg
- rząd 7 (y≈399): sześciokąt, druga kolumna: **Board** (ikona walca/deski, podświetla się po W)
- dalej: strzałki przesuwania, obrót/„fit”, lupa, sześcian, taśma miernicza, kątomierz, wymiarowanie, tekst „T”, narzędzia osi, itd.

Na starcie podświetlona jest **Select** (x≈31, y≈126). Po wciśnięciu R podświetla się ikona Rectangle (x≈73, y≈305). Po W — ikona Board (x≈73, y≈395).

## Pasek statusu (na dole okna)

- Rectangle (R): **„Select first corner, or type [x,y,z].”**
- Board (W): **„Add a wood material first (Materials panel, +), then pick its stock in the Board panel.”**
- Błąd wklejania: „Nothing to paste: copy something first”

## Widok na start

Nowy, pusty model: osie 3D — czerwona (X), zielona (Y), niebieska (Z); linie dodatnie ciągłe, ujemne przerywane.
Punkt przecięcia osi (origin) na zrzucie 1920×1080: **(856, 543)**.
