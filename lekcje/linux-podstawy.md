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
ls -a               # także pliki ukryte
ls -la              # to samo ze szczegółami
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

## Obróbka tekstu, gdy grep to za mało

```bash
sed 's/stare/nowe/g' plik           # zamień tekst (wynik na ekranie)
sed -n '10,20p' plik                # wiersze od 10 do 20
awk -F';' '{print $2}' dane.csv     # druga kolumna, separator ;
awk -F';' 'NR>1 {s+=$4} END {print s}' dane.csv   # suma czwartej kolumny
tr 'a-z' 'A-Z' < plik               # małe litery na wielkie
diff stary.txt nowy.txt             # czym różnią się pliki
sort -t';' -k4 -n dane.csv          # sortuj po czwartej kolumnie
grep -A2 -B1 "ERROR" plik           # także 2 wiersze po i 1 przed
```

## Rób coś z każdym znalezionym plikiem

```bash
find . -name "*.log" -exec wc -l {} \;     # dla każdego osobno
find . -type f -print0 | xargs -0 sha256sum  # bezpieczne dla nazw ze spacją
for f in *.jpg; do exiftool -Model "$f"; done
```

## Dowiązania

- **Symboliczne** (`ln -s cel nazwa`): skrót do ścieżki. Po usunięciu celu przestaje działać.
- **Twarde** (`ln cel nazwa`): druga nazwa tego samego pliku, z tym samym **numerem i-węzła** (`ls -i`). Treść zniknie dopiero po usunięciu wszystkich nazw.

## Edytor vim: minimum, żeby wyjść

`i` wchodzi w pisanie, `Esc` z niego wychodzi, `:wq` zapisuje i kończy, `:q!` kończy bez zapisu, `/słowo` szuka.

## Powłoka i zmienne

- **Powłoka (shell)** przyjmuje polecenia i uruchamia programy. Najczęstsza to **bash**, inne to zsh, sh i fish.
- `echo $PATH` pokazuje katalogi, w których system szuka programów. `env` wypisuje wszystkie zmienne.
- `komenda &` uruchamia w tle, `jobs` pokazuje takie zadania, `fg` przywraca, `nohup` pozwala działać po wylogowaniu.
- **Dystrybucje:** Debian, Ubuntu, Kali (narzędzia do testów bezpieczeństwa), Fedora, Red Hat Enterprise Linux, Arch, Alpine (bardzo mała, w kontenerach).
