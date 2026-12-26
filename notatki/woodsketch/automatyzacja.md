# WoodSketch — automatyzacja (sterowanie zdalne)

Skrypty pomocnicze (poza repo, w temp): `ui.ps1` (mysz/klawiatura/zrzut), `type.ps1` (prototyp).

## Okno

- Proces: `woodsketch.exe`, ścieżka `C:\Users\andrzej\AppData\Local\WoodSketch\current\woodsketch.exe`.
- HWND okna zmienia się między uruchomieniami. **Nie ufać `MainWindowHandle`** — potrafi wskazywać pomocnicze okno `Winit Thread Event Target` (pusty tytuł, klasa `Winit Thread Event Target`). Właściwe okno ma tytuł `Untitled - WoodSketch` (albo inny z `WoodSketch`) i klasę `Window Class`. Szukać przez `EnumWindows` wśród okien procesu `woodsketch`, filtrując po tytule zawierającym `WoodSketch`.
- Okno bywa zminimalizowane poza ekranem (rect np. `-25600,-25600,...`, nadal `IsWindowVisible=True`). Najpierw `ShowWindow(hwnd, 9)` (SW_RESTORE), potem `ShowWindow(hwnd, 3)` (SW_MAXIMIZE).
- `SetForegroundWindow` samo w sobie bywa blokowane przez Orcę. Skuteczna aktywacja: `AttachThreadInput` bieżącego wątku do wątku okna pierwszoplanowego i docelowego, `ShowWindow(9)`, `ShowWindow(3)`, `SetWindowPos(HWND_TOP|SHOWWINDOW)`, `BringWindowToTop`, `SetForegroundWindow`, `SetActiveWindow`, `SetFocus`. `GetCurrentThreadId` jest w `kernel32.dll` (nie `user32.dll`).

## Pułapki

1. **Skalowanie DPI 125%** — proces PowerShell domyślnie DPI-unaware dostaje współrzędne logiczne 1536×864, a zrzuty są przeskalowane. Rozwiązanie: wywołać `SetProcessDPIAware()` na początku skryptu; wtedy ekran ma 1920×1080 i współrzędne 1:1 z klawiszami/myszą.
2. **Fokus** — aplikacja Orca (czat) przechwytuje pierwszy plan, gdy użytkownik w niej pisze albo gdy uruchamiany jest nowy proces. Przed każdą akcją aktywować okno WoodSketch w **tym samym procesie**, który wykonuje klik/typ — pełna procedura `ForceForeground` z `AttachThreadInput` opisana w sekcji „Okno” (samo `ShowWindow` + `SetForegroundWindow` nie wystarcza).
3. **Klawiatura** — `keybd_event` z kodem znaku: dla liter używać wielkich kodów VK (`W` 0x57, `R` 0x52). Do tekstu z dowolnymi znakami (`[0,0,0]`) używać `SendInput` z `KEYEVENTF_UNICODE` (4) i `KEYEVENTF_KEYUP` (2).
4. **Menu** — menu otwiera się kliknięciem; jeśli akcja jest w osobnym wywołaniu procesu, ponowna aktywacja okna zamyka menu. Klikać pozycję menu w tym samym przebiegu lub używać skrótów.
5. **Kopiowanie/wklejanie** — `Set-Clipboard` + Ctrl+V w osobnym procesie nie zadziałało (WoodSketch: „Nothing to paste”). Używać Unicode SendInput.

## Zweryfikowane akcje

- Nacisk `R` → aktywuje Rectangle; status: „Select first corner, or type [x,y,z].”
- Nacisk `W` → aktywuje Board; status: „Add a wood material first (Materials panel, +), then pick its stock in the Board panel.”
- Nacisk Esc → anuluje narzędzie.
- Klik myszy w obszarze widoku z aktywnym narzędziem Board utworzył kropkę podglądu (punkt wstawienia) w miejscu kursora.
