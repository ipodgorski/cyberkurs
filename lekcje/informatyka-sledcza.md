# Informatyka śledcza: od nośnika do wniosku

## Cztery etapy

1. **Zabezpieczenie**: przejęcie nośnika lub danych.
2. **Pozyskanie**: kopia bit po bicie i jej hash.
3. **Analiza**: praca wyłącznie na kopii.
4. **Raport**: co znaleziono, gdzie i jak to powtórzyć.

> **Zasada główna:** niczego nie zmieniaj, a jeśli musisz, zapisz co i dlaczego. Ktoś inny, pracując na tej samej kopii, musi dojść do tego samego wyniku.

**Łańcuch dowodowy (chain of custody)** to nieprzerwany zapis: kto, kiedy, co i komu przekazał. Luka daje obronie argument, że dowód podmieniono.

## Kolejność ulotności

Zbieraj najpierw to, co zniknie najszybciej:

1. rejestry i cache procesora
2. **pamięć RAM**, połączenia sieciowe, procesy
3. pliki tymczasowe
4. dysk
5. logi na innych serwerach
6. kopie zapasowe

**Włączony komputer:** zdjęcie ekranu → sprawdź, czy dysk jest szyfrowany → zrzut RAM → dane na żywo → dopiero wyłączenie. **Wyłączony:** nie włączaj.

## Kopia nośnika

**Kopia binarna (obraz)** zawiera także skasowane pliki i wolne miejsce. Zwykłe kopiowanie plików tego nie daje.

- **Write blocker**: urządzenie, które przepuszcza odczyt i blokuje zapis.
- Formaty: **RAW/dd** (`.dd`, `.img`, `.001`), **E01** (EnCase, z kompresją i hashami), **AFF4**.
- **`.001`** to zwykle surowy obraz lub jego pierwsza część (dalej `.002`, `.003`).

```bash
sudo dd if=/dev/sdb of=dowod.dd bs=4M status=progress   # if = źródło, of = cel
sha256sum dowod.dd > dowod.dd.sha256
sha256sum -c dowod.dd.sha256                            # kontrola później
```

Pomylenie `if` z `of` niszczy dowód. Dlatego w praktyce używa się Guymagera lub FTK Imagera.

## Obraz dysku w terminalu: The Sleuth Kit

```bash
file dysk.001                        # co to jest
mmls dysk.001                        # partycje i ich sektory startowe
fsstat -o 2048 dysk.001 | head       # system plików i etykieta
fls -r -p -o 2048 dysk.001           # wszystkie pliki. Gwiazdka * = usunięty
fls -r -p -d -o 2048 dysk.001        # tylko usunięte
icat -o 2048 dysk.001 28 > plik.txt  # wydobądź plik o numerze 28
istat -o 2048 dysk.001 28            # jego daty i sektory
```

`-o 2048` to sektor, od którego zaczyna się partycja. Tę liczbę podaje `mmls` w kolumnie Start.

Partycję można też podłączyć tylko do odczytu. Offset podaje się w bajtach: 2048 × 512 = 1048576.

```bash
sudo mount -o ro,loop,offset=1048576 dysk.001 /mnt
```

W ten sposób nie zobaczysz jednak plików usuniętych.

## Obraz dysku w Autopsy (wersja przeglądarkowa)

1. W terminalu: `sudo autopsy`. Nie zamykaj tego okna.
2. W przeglądarce otwórz `http://localhost:9999/autopsy`.
3. **New Case** → nazwa bez spacji → **New Case** → **Add Host** → **Add Host** → **Add Image**.
4. **Add Image File** → pełna ścieżka do pliku, np. `/home/jan/lab/zadanie2/dysk.001` → typ **Disk** → **Next**.
5. Autopsy sam wykryje partycję → **Add** → **OK**.
6. Zaznacz wiersz **C:/** (fat32) → **Analyze** → **File Analysis**.
7. Usunięte pliki są na czerwono. Przycisk **All Deleted Files** pokaże wszystkie naraz.
8. Kliknij nazwę pliku, aby zobaczyć treść, albo użyj **Keyword Search**.

W ścieżkach Linuksa używaj `/`, nigdy `\`.

> Na Windowsie jest **Autopsy 4** z innym, okienkowym interfejsem: New Case → Add Data Source → Disk Image → wybór modułów → drzewo po lewej, a w nim Deleted Files.

## Odzyskiwanie

- **Z tablicy systemu plików**: wpis jeszcze istnieje, znamy nazwę i daty (`fls`, `icat`).
- **Carving**: wpisu już nie ma, więc szuka się sygnatur w surowych danych (`foremost`, `scalpel`, `photorec`). Nazwy przepadają.
- **Slack space**: końcówka klastra za plikiem. Mogą tam leżeć resztki starego pliku.

## Czas

- Zapisuj strefę. Najlepiej pracuj w **UTC**. Polska to UTC+1 zimą i UTC+2 latem.
- **Unix time**: sekundy od 1.01.1970 UTC. Zamiana: `date -u -d @1775550720`.
- FAT zapisuje czas **lokalny** bez strefy, NTFS zapisuje UTC.
- **Oś czasu (timeline)** układa zdarzenia z wielu źródeł po kolei.

## Narzędzia

| Zadanie | Programy |
|---|---|
| Obraz dysku | FTK Imager, Guymager, dd |
| Analiza dysku | Autopsy, X-Ways, EnCase, Magnet AXIOM |
| Pamięć RAM | Volatility, zrzut: WinPmem, LiME |
| Sieć | Wireshark, tshark, NetworkMiner |
| Metadane | ExifTool |
| Dekodowanie | CyberChef |
| Malware | Ghidra, PEStudio, YARA |
| Hasła | John the Ripper, hashcat |
