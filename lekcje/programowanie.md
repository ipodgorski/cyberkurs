# Języki programowania

Najwięcej zadań dotyczy Pythona i pojęć ogólnych. Nie trzeba być programistą, trzeba umieć **przeczytać** krótki kod.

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

## Od pomysłu do programu

**Cykl życia oprogramowania:** wymagania → projekt → programowanie → testy → wdrożenie → utrzymanie. *Kaskadowo* etapy idą po kolei, *zwinnie* (Agile, Scrum) powtarzają się w krótkich sprintach.

- **Kompilator** tłumaczy cały program, **interpreter** wykonuje linia po linii. **Biblioteka** to gotowe funkcje, a **framework** to szkielet aplikacji (Django, React, Spring).
- **Front-end** działa w przeglądarce (HTML, CSS i JavaScript), **back-end** na serwerze (np. PHP, Python, Java). **REST API** wymienia dane przez HTTP, zwykle w JSON.
- **Testy:** jednostkowe (jedna funkcja), integracyjne (współpraca części), akceptacyjne (czy klient tego chciał).
- **CI/CD**: automatyczne testy i wdrażanie po każdej zmianie.
- **Statyczne typowanie** (Java, C, Go): typ znany przed uruchomieniem. **Dynamiczne** (Python, JavaScript): sprawdzany w trakcie.
- **Garbage collector** (Java, C#, Python, Go) sam zwalnia pamięć. W C robi to programista.

## Python: częste pułapki w pytaniach

```python
"5" + "5"             # '55', łączenie tekstów
int("5") + 5          # 10
"abc"[1]              # 'b'
"abcdef"[1:4]         # 'bcd', bez końca zakresu
[1, 2] + [3]          # [1, 2, 3]
{1, 2, 2}             # {1, 2}
not True or True      # True
10 / 4, 10 // 4       # 2.5, 2
a = [1]; b = a; b.append(2)   # a też ma [1, 2]
d = {"ip": "10.0.0.1"}; d.get("port")   # None, bez błędu
```

- `break` kończy pętlę, `continue` przechodzi do następnego obiegu.
- `try` / `except` łapie błąd, żeby program się nie zatrzymał.
- `with open("plik") as f:` sam zamyka plik. Tryby: `"r"` czytaj, `"w"` nadpisz, `"a"` dopisz, `"rb"` bajty.
- `if __name__ == "__main__":` to miejsce, od którego zwykle rusza skrypt.

## Sortowanie i struktury w jednej tabeli

| Nazwa | Zapamiętaj |
|---|---|
| Bąbelkowe | proste i wolne, O(n²) |
| Szybkie (quicksort) | średnio O(n log n), najgorzej O(n²) |
| Przez scalanie (merge) | zawsze O(n log n) |
| Tablica z hashowaniem | szukanie średnio O(1) |
| Drzewo binarne | mniejsze w lewo, większe w prawo |
| Graf | wierzchołki i krawędzie, np. sieć znajomych |

Więcej o skryptach w innych językach znajdziesz w lekcji [Czytanie kodu](#lekcja-czytanie-kodu).
