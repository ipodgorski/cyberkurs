# Linux: poruszanie się i praca z plikami

Terminal Linuksa najczęściej decyduje o wyniku praktyki. Wpisuj każdy przykład.

## Trzy zdania na start

- Wszystko jest plikiem, a drzewo zaczyna się od `/`. Nie ma liter dysków.
- Wielkość liter ma znaczenie: `Plik.txt` i `plik.txt` to dwa pliki.
- Pliki zaczynające się od kropki są **ukryte**.

| Katalog | Zawartość |
|---|---|
| `/home` | katalogi użytkowników (`~` to twój) |
| `/root` | katalog administratora |
| `/etc` | konfiguracja |
| `/var/log` | logi |
| `/tmp` | pliki tymczasowe |
| `/bin`, `/usr/bin` | programy |
| `/dev` | urządzenia, np. `/dev/sda` (dysk) |
| `/proc` | informacje o procesach, istnieje tylko w pamięci |
| `/mnt`, `/media` | podłączone nośniki |

## Klawisze, które oszczędzają czas

`Tab` dokańcza nazwę, `↑` przywołuje poprzednią komendę, `Ctrl+R` szuka w historii, `Ctrl+C` przerywa, `q` wychodzi z podglądu `less` i `man`.

## Poruszanie się

```bash
pwd                 # gdzie jestem
ls                  # co tu jest
ls -la              # wszystko, także ukryte, ze szczegółami
cd Pulpit           # wejdź
cd ..               # poziom wyżej
cd ~                # do domu
```

Nazwa ze spacją wymaga cudzysłowu: `cd "Moje pliki"`. Nazwa zaczynająca się od myślnika: `cat ./-plik`.

## Czytanie plików

```bash
cat plik.txt        # całość
less plik.txt       # strona po stronie, / szuka, q kończy
head -n 5 plik      # pierwsze 5 wierszy
tail -n 20 plik     # ostatnie 20
tail -f plik        # śledź na żywo
wc -l plik          # policz wiersze
file plik           # co to naprawdę jest
```

## Tworzenie, kopiowanie, usuwanie

```bash
mkdir -p a/b/c      # katalogi, także pośrednie
touch nowy.txt
cp zrodlo cel       # katalog: cp -r
mv stara nowa       # przenieś lub zmień nazwę
rm plik             # bez kosza! katalog: rm -r
nano plik.txt       # edytor: Ctrl+O zapisz, Ctrl+X wyjdź
```

## Szukanie

**`find` szuka plików po cechach:**

```bash
find . -name "*.jpg"                    # po nazwie
find . -iname "*haslo*"                 # bez względu na wielkość liter
find . -type f -name ".*"               # ukryte pliki
find / -user anna 2>/dev/null           # należące do użytkownika anna
find . -size +10M                       # większe niż 10 MB
find . -newermt "2026-04-01"            # zmienione po dacie
```

`2>/dev/null` wyrzuca komunikaty o błędach, np. „Permission denied”.

**`grep` szuka tekstu w środku plików:**

```bash
grep -rin "haslo" .        # -r w podkatalogach, -i ignoruj wielkość, -n numer wiersza
grep -v "GET" access.log   # wiersze BEZ słowa
grep -c "Failed" auth.log  # ile wierszy
grep -E "admin|root" plik  # jedno lub drugie
grep -oE "([0-9]{1,3}\.){3}[0-9]{1,3}" plik   # same adresy IP
```

## Łączenie komend

| Zapis | Działanie |
|---|---|
| `a \| b` | wynik a trafia do b |
| `a > plik` | zapisz, nadpisując |
| `a >> plik` | dopisz na końcu |
| `a && b` | b tylko, gdy a się udało |

**Najważniejsza linijka w analizie logów**, czyli „kto najczęściej”:

```bash
cut -d' ' -f1 access.log | sort | uniq -c | sort -rn | head
```

Czytaj ją po kolei: weź pierwszą kolumnę → posortuj → policz powtórzenia → posortuj malejąco → pokaż 10 pierwszych. `uniq` łączy tylko **sąsiednie** wiersze, dlatego najpierw musi być `sort`.

Zamiast `cut` można użyć `awk '{print $1}'`.

## Pomoc bez internetu

```bash
man ls              # pełna instrukcja, /słowo szuka
ls --help           # skrót
apropos hash        # jaka komenda od tego jest
which exiftool      # czy program jest zainstalowany
```

> Na teście nie ma internetu, ale `man` jest. Ćwicz szukanie w nim już teraz.
