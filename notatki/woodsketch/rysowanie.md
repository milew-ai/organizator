# WoodSketch — rysowanie

## Narzędzia i skróty (sprawdzone)

- **Select** — strzałka, domyślne narzędzie. Esc anuluje aktywną operację/narzędzie.
- **Rectangle (R)** — rysowanie prostokąta. W pasku statusu: „Select first corner, or type [x,y,z].”
  - Można klikać w widoku albo wpisywać współrzędne w formacie `[x,y,z]` (przecinki, nawiasy kwadratowe) i zatwierdzać Enterem.
  - Po wybraniu pierwszego narożnika kolejny krok to wybór przeciwległego narożnika (prawdopodobnie też można wpisać współrzędne).
  - Pole „Dimensions” w prawym dolnym rogu pokazuje/pozwala wpisywać wymiary.
- **Line (L)**, **Arc (A)**, **Circle (C)** — pozostałe narzędzia z menu Draw (skróty z menu).
- **Board (W)** — narzędzie tworzenia deski/płyty (osobny byt „board”).
  - Wymaga najpierw materiału drzewnego: komunikat „Add a wood material first (Materials panel, +), then pick its stock in the Board panel.”
  - W panelu Default Tray trzeba dodać materiał (Materials → „+”) i wybrać go w Board → „Pick a material”.

## Stan pustego modelu

- Origin (0,0,0) w widoku Iso wypada w punkcie **(856, 543)** na zrzucie 1920×1080 (gdy otwarty tray po prawej; bez traya obszar widoku jest szerszy, środek ok. 960).
- Osie: X czerwona (w prawo), Y zielona (w lewo-górę), Z niebieska (pionowo w górę).

## Procedura rysowania prostokąta (do dokończenia testem)

1. Naciśnij `R` (albo Draw → Rectangle).
2. Wpisz `[0,0,0]` + Enter (albo kliknij origin) — pierwszy narożnik.
3. Wybierz drugi narożnik, np. wpisując `[800,400,0]` lub klikając w widoku.
4. Ewentualnie dopasuj widok (ikona Dopasuj / Iso).

## Ograniczenia i uwagi

- Skróty klawiszowe wysyłane zdalnie muszą używać kodów VK jak dla wielkich liter (np. `W` = 0x57); małe litery w `keybd_event` mają inne znaczenie (np. 0x77 to F8).
- Wpisywanie tekstu ze znakami `[`, `]`, `,` wymaga wysyłania Unicode (SendInput KEYEVENTF_UNICODE) — zwykłe VK dla tych znaków nie działa.
