# Języki programowania

Kandydaci wspominają głównie o Pythonie i pojęciach ogólnych. Nie trzeba być programistą, trzeba umieć **przeczytać** krótki kod.

## Podział

- **Kompilowane:** kod zamienia się w program przed uruchomieniem (C, C++, Rust, Go).
- **Interpretowane:** wykonywane na bieżąco (Python, JavaScript, PHP, Bash).
- **Pośrednie:** kompilacja do kodu bajtowego, który uruchamia maszyna wirtualna (Java → JVM, C# → .NET).
- **Niskopoziomowe:** asembler, blisko procesora. **Wysokopoziomowe:** bliżej człowieka.

| Język | Typowe użycie |
|---|---|
| Python | automatyzacja, analiza danych, AI |
| JavaScript | strony WWW, Node.js |
| PHP | serwery WWW, WordPress |
| Java, Kotlin | Android, systemy firmowe |
| Swift | iOS |
| C, C++ | systemy, sterowniki, gry |
| C# | Windows, gry (Unity) |
| SQL | zapytania do baz (nie jest językiem ogólnego przeznaczenia) |
| Bash, PowerShell | skrypty administracyjne |

**HTML i CSS to nie języki programowania.** HTML opisuje strukturę strony (język znaczników), CSS wygląd.

## Python: przeczytaj i zrozum

```python
imie = "Ola"            # tekst (str)
wiek = 30               # liczba całkowita (int)
kwota = 9.99            # zmiennoprzecinkowa (float)
aktywny = True          # prawda/fałsz (bool)
```

**Listy** liczy się od **zera**:

```python
porty = [22, 80, 443]
porty[0]        # 22
porty[-1]       # 443, ostatni
len(porty)      # 3
porty.append(53)
```

| Struktura | Zapis | Cecha |
|---|---|---|
| lista | `[1, 2]` | można zmieniać |
| krotka (tuple) | `(1, 2)` | nie można zmieniać |
| słownik (dict) | `{"ip": "10.0.0.1"}` | klucz → wartość |
| zbiór (set) | `{1, 2}` | bez powtórzeń |

**Warunki i pętle.** Blok wyznaczają **wcięcia**:

```python
for port in porty:
    if port == 22:
        print("SSH")
    elif port in (80, 443):
        print("WWW")
    else:
        print("inny")
```

`range(3)` daje 0, 1, 2. `range(1, 4)` daje 1, 2, 3, bez końca zakresu.

**Funkcja:**

```python
def dodaj(a, b=1):
    return a + b

dodaj(5)      # 6
```

**Operatory:** `==` porównuje, `=` przypisuje, `%` to reszta z dzielenia (`7 % 3` = 1), `//` dzielenie całkowite (`7 // 2` = 3), `**` potęga.

## Skrypt śledczy: policz hashe

```python
import hashlib
from pathlib import Path

for plik in Path("Pulpit").rglob("*"):
    if plik.is_file():
        h = hashlib.sha256(plik.read_bytes()).hexdigest()
        print(h[:16], plik)
```

## Skrypt śledczy: kto atakował SSH

```python
import re
from collections import Counter

licznik = Counter()
for wiersz in open("auth.log"):
    m = re.search(r"Failed password .* from (\S+)", wiersz)
    if m:
        licznik[m.group(1)] += 1

for ip, ile in licznik.most_common(5):
    print(ip, ile)
```

## Wyrażenia regularne

| Znak | Znaczenie |
|---|---|
| `.` | dowolny znak |
| `\d` | cyfra |
| `\w` | litera, cyfra lub `_` |
| `\s` | biały znak |
| `*` / `+` / `?` | 0 lub więcej / 1 lub więcej / 0 lub 1 |
| `{2,4}` | od 2 do 4 razy |
| `^` / `$` | początek / koniec wiersza |
| `[a-f0-9]{64}` | hash SHA-256 |

## Programowanie obiektowe

- **Klasa** to projekt, **obiekt** to gotowy egzemplarz.
- **Dziedziczenie**: klasa przejmuje cechy innej.
- **Hermetyzacja** (enkapsulacja): dane ukryte w środku obiektu.
- **Polimorfizm**: ta sama metoda działa różnie dla różnych klas.
- **Abstrakcja**: widać to, co istotne, bez szczegółów.

## Struktury i algorytmy

- **Stos (stack)**: LIFO, ostatni wchodzi, pierwszy wychodzi. **Kolejka (queue)**: FIFO.
- **Wyszukiwanie binarne** działa na posortowanych danych i dzieli zakres na pół: O(log n).
- Złożoność rośnie tak: O(1) < O(log n) < O(n) < O(n log n) < O(n²).
- **Rekurencja**: funkcja wywołuje samą siebie i potrzebuje warunku stopu.

## Pojęcia z praktyki

**Git**: historia zmian w kodzie (commit, branch, merge). **API**: sposób, w jaki programy ze sobą rozmawiają. **JSON / XML**: formaty wymiany danych. **IDE**: środowisko do pisania kodu. **Debugger**: wykonuje program krok po kroku. **Buffer overflow**: zapis poza przydzieloną pamięcią, typowy błąd w C. **Reverse engineering**: odtwarzanie działania programu bez kodu źródłowego (Ghidra, IDA).
