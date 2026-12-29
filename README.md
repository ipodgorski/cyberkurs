# Cyberkurs

Interaktywny kurs po polsku: podstawy komputerów, sieci, Linux, Windows, OSINT, informatyka śledcza, prawo i angielski IT. Ma 34 lekcje z prostymi definicjami, rysunkami i mini-grami, słowniczek, terminal ćwiczeniowy, trener podsieci, fiszki, zadania praktyczne poprzedzone przykładami krok po kroku i egzaminy próbne na czas.

Pytania i zadania napisano na potrzeby nauki. Osoby, domeny i adresy w ćwiczeniach są zmyślone.

## Uruchomienie na własnym komputerze

Strona wczytuje lekcje z plików, więc potrzebuje prostego serwera:

```
python3 -m http.server 8000
```

Potem otwórz <http://localhost:8000>.

## Co gdzie jest

- `lekcje/` – teksty lekcji
- `dane/` – pytania, definicje, fiszki, teksty angielskie i zadania praktyczne. Pole `id` musi zostać bez zmian, bo po nim liczony jest postęp.
- `js/` – mapa, mini-gry, terminal, egzaminy
- `nauka.zip` – pliki do przykładów krok po kroku w zakładce Praktyka
- `lab.zip`, `lab2.zip` – pakiety do zadań praktycznych na maszynę wirtualną z Ubuntu 24.04
- `maszyna.sh` – jedną komendą instaluje programy i pobiera pakiety w maszynie z Ubuntu 24.04
- `.nojekyll` – bez tego pliku GitHub Pages przerobi lekcje na HTML i kurs się nie wczyta

Postęp zapisuje się tylko w przeglądarce. Na inne urządzenie przenosi go kod z dołu strony głównej.

Licencje użytych bibliotek są w `LICENCJE.txt`.
