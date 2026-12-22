# Metadane plików

**Metadane to dane o danych.** Zdjęcie pokazuje plażę, a metadane mówią, jakim telefonem, kiedy i gdzie je zrobiono. To jeden z najczęściej wspominanych tematów części praktycznej.

## Trzy miejsca, w których trzeba patrzeć

**1. System plików** (nie wędruje z plikiem przez internet):

| Skrót | Znaczenie |
|---|---|
| **M** (Modified) | zmiana treści |
| **A** (Accessed) | ostatni odczyt |
| **C** (Changed) | Linux: zmiana atrybutów pliku (i-węzła). To **nie** jest data utworzenia |
| **B** (Birth) | utworzenie |

Razem to znaczniki **MACB**. Kopiowanie pliku na inny dysk zwykle tworzy nową datę utworzenia, a data modyfikacji zostaje. Dlatego plik może wyglądać na „zmodyfikowany przed utworzeniem”. To normalne i świadczy o kopiowaniu.

**2. Wnętrze pliku** (wędruje razem z nim):

| Rodzaj | Standard | Przykładowe pola |
|---|---|---|
| Zdjęcia | EXIF, IPTC, XMP | model aparatu, czas, GPS, program |
| Dokumenty Office | `docProps/core.xml` i `app.xml` | autor, ostatnio zapisał, liczba znaków, firma, czas edycji |
| PDF | Info, XMP | autor, program, daty |
| Muzyka | ID3 | wykonawca, album |

**3. Sygnatura pliku (magic bytes)**: pierwsze bajty mówią, czym plik naprawdę jest, niezależnie od rozszerzenia.

| Typ | Pierwsze bajty (hex) | Jako tekst |
|---|---|---|
| JPEG | `FF D8 FF` | |
| PNG | `89 50 4E 47 0D 0A 1A 0A` | `.PNG` |
| GIF | `47 49 46 38` | `GIF8` |
| PDF | `25 50 44 46` | `%PDF` |
| ZIP, DOCX, XLSX, APK, JAR | `50 4B 03 04` | `PK` |
| EXE, DLL | `4D 5A` | `MZ` |
| ELF (program Linux) | `7F 45 4C 46` | `.ELF` |
| RAR | `52 61 72 21` | `Rar!` |
| 7z | `37 7A BC AF 27 1C` | `7z` |
| SQLite | `53 51 4C 69 74 65` | `SQLite` |

> **DOCX to archiwum ZIP.** Zmień rozszerzenie kopii na `.zip`, rozpakuj i zajrzyj do `docProps`.

## Narzędzia w Linuksie

```bash
file faktura.pdf                 # prawdziwy typ, z sygnatury
stat faktura.pdf                 # rozmiar, uprawnienia, czasy
exiftool zdjecie.jpg             # wszystkie metadane z wnętrza
exiftool -GPSPosition -Model zdjecie.jpg
exiftool -r -csv katalog/        # cały katalog do tabeli
xxd plik | head                  # podgląd bajtów
strings plik | less              # czytelne teksty z pliku binarnego
```

Bez `exiftool` spróbuj: `file zdjecie.jpg` (pokaże część EXIF), prawy przycisk → Właściwości → Obraz, albo `strings zdjecie.jpg | head`.

## Narzędzia w Windows

- Prawy przycisk → **Właściwości → Szczegóły**: autor, liczba znaków, model aparatu, GPS.
- `Get-FileHash plik.docx` w PowerShellu liczy SHA-256. W wierszu poleceń: `certutil -hashfile plik.docx SHA256`.
- **HxD** do podglądu bajtów, **Notepad++** do EML i plików tekstowych.
- Włącz „Rozszerzenia nazw plików” i „Ukryte elementy” w menu Widok Eksploratora.

## Od GPS do miejsca

EXIF podaje np. `53 deg 0' 33.48" N, 18 deg 36' 16.56" E`. Zamiana na stopnie dziesiętne:

**stopnie + minuty / 60 + sekundy / 3600**

53 + 0/60 + 33,48/3600 = **53,0093** oraz 18 + 36/60 + 16,56/3600 = **18,6046**. To centrum Torunia. S i W dają znak minus.

Na teście bez internetu mapy nie będzie. Orientacja dla Polski: Warszawa 52,2 / 21,0, Kraków 50,1 / 19,9, Gdańsk 54,4 / 18,6, Wrocław 51,1 / 17,0, Poznań 52,4 / 16,9, Szczecin 53,4 / 14,6.

## Naprawa uszkodzonego nagłówka

Obraz się nie otwiera, a `file` pokazuje `data`? Sprawdź pierwsze bajty i porównaj z tabelą.

```bash
cp uszkodzony.png kopia.png                       # zawsze pracuj na kopii
xxd kopia.png | head -1
printf '\x89PNG' | dd of=kopia.png bs=1 conv=notrunc
file kopia.png
```

W programie graficznym (GHex, HxD) po prostu wpisz właściwe bajty i zapisz.

## Czy metadanym można wierzyć?

Nie bezwarunkowo. `exiftool -AllDates="2020:01:01 12:00:00" plik.jpg` zmienia je w sekundę. Zegar aparatu mógł być źle ustawiony. Metadane to **poszlaka**, którą trzeba potwierdzić innym źródłem.

## Filmy, dźwięk i dokumenty: co jeszcze sprawdzić

```bash
ffprobe -hide_banner film.mp4            # kodek, czas trwania, data utworzenia
mediainfo nagranie.wav                   # to samo w tabeli
pdfinfo umowa.pdf                        # autor, program, daty, liczba stron
exiftool -a -G1 -s plik                  # wszystkie pola z nazwą grupy
unzip -l umowa.docx                      # co jest w środku dokumentu
```

- **PDF** może zawierać **starsze wersje** siebie. Zmiany dopisuje się na końcu pliku, więc kilka znaczników `%%EOF` oznacza kilka zapisów.
- **DOCX**: liczba rewizji, łączny czas edycji (`TotalTime` w minutach), szablon, komentarze i śledzone zmiany.
- **Miniatura w EXIF** może pokazywać zdjęcie **sprzed** przycięcia.
- **Wydruk** z niektórych kolorowych drukarek laserowych ma ledwie widoczne żółte kropki z numerem seryjnym i datą.

## Usuwanie metadanych

```bash
exiftool -all= -o czyste.jpg zdjecie.jpg   # kopia bez metadanych
mat2 dokument.pdf                          # program do czyszczenia
```

W Windows: Właściwości → Szczegóły → „Usuń właściwości i informacje osobiste”.

Brak metadanych też jest informacją. Zdjęcie „prosto z telefonu” bez EXIF najpewniej przeszło przez komunikator albo zostało celowo wyczyszczone. WhatsApp i Facebook usuwają GPS, a wysłanie zdjęcia **jako pliku** zwykle go zachowuje.

## Zapis tej samej daty w różnych miejscach

`2026:05:01 12:30:00` w EXIF to czas **lokalny aparatu**, często bez strefy. Pole `OffsetTimeOriginal` podaje strefę, a `GPSTimeStamp` zawsze jest w **UTC**. Różnica między nimi zdradza źle ustawiony zegar.
