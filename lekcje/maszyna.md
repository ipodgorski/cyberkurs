# Maszyna do ćwiczeń: VMware i Ubuntu

Na Windowsie instalujesz tylko **VMware**. Cała reszta działa w środku, w osobnym komputerze z Linuksem, więc niczego na swoim laptopie nie zepsujesz. Zajmie to około półtorej godziny, a większość to czekanie na pobieranie.

## Co i po co instalujesz

| Co | Po co | Ile zajmuje |
|---|---|---|
| **VMware Workstation Pro** | uruchamia drugi komputer w oknie. Jest darmowy, bez klucza | ok. 1,5 GB |
| **Ubuntu 24.04** | system, na którym sprawdzono wszystkie ćwiczenia | plik ok. 6 GB, potem ok. 20 GB |
| **Skrypt `maszyna.sh`** | jedną komendą instaluje programy i pobiera pliki do spraw | ok. 3 GB, w środku maszyny |

> **Zrób to pierwszego dnia:** załóż konto w Broadcom (krok 2). Firma sprawdza nowe konta, zanim pozwoli pobrać program. Broadcom uprzedza, że może to potrwać nawet kilka tygodni. W razie czekania użyj na razie VirtualBoxa, opisanego na końcu lekcji.

## Krok 1. Sprawdź laptop

1. Kliknij prawym przyciskiem przycisk **Start** i wybierz **Menedżer zadań**, potem **Wydajność** i **Procesor**.
2. Poszukaj napisu **Wirtualizacja**. Ma być **Włączone**.
3. Sprawdź wolne miejsce na dysku. Potrzebujesz około **40 GB**.

Wirtualizacja jest wyłączona? Uruchom komputer ponownie i wejdź do BIOS-u (zwykle klawisz F2 albo Delete). Włącz opcję **Intel Virtualization Technology (VT-x)** albo **SVM Mode** (AMD), zapisz i wyjdź.

| RAM w laptopie | Daj maszynie |
|---|---|
| 8 GB | 4096 MB |
| **16 GB** | **6144 MB** |
| 32 GB | 8192 MB |

## Krok 2. Pobierz VMware

1. Wejdź na [support.broadcom.com](https://support.broadcom.com) i kliknij **Register**. Konto jest darmowe, a pole Site ID możesz pominąć.
2. Wpisz **prawdziwe** imię, nazwisko i pełny adres, ale **bez polskich znaków** (np. *Lodz*, nie *Łódź*). Zmyślone dane mogą zablokować pobieranie.
3. Po zalogowaniu wybierz u góry po prawej **VMware Cloud Foundation**.
4. Po lewej kliknij **My Downloads**, a potem link **Free Software Downloads available HERE**.
5. Znajdź **VMware Workstation Pro**, wybierz wersję **for Windows** i najnowsze wydanie (w grudniu 2026 r. to **26H1u1**).
6. Otwórz link **Terms and Conditions**, wróć do karty i zaznacz zgodę. Dopiero teraz działa ikona pobierania.
7. Przy pierwszym pobraniu pojawi się prośba o dodatkowe dane. Kliknij **Yes**, wypełnij formularz, **Submit** i kliknij pobieranie jeszcze raz.

Pobieraj tylko ze strony Broadcom. Instalatory z przypadkowych stron to klasyczna droga dla malware.

## Krok 3. Zainstaluj VMware

1. Uruchom pobrany plik `VMware-workstation-full-….exe`.
2. Klikaj **Next**, zaakceptuj umowę i zostaw ustawienia domyślne.
3. Może pojawić się informacja o **Hyper-V**. To nie błąd. Kliknij **Next**, a VMware użyje mechanizmu wbudowanego w Windows.
4. Kliknij **Install**, potem **Finish** i uruchom komputer ponownie.
5. Przy pierwszym uruchomieniu wybierz wersję darmową. Klucza nie wpisujesz.

## Krok 4. Pobierz Ubuntu i sprawdź plik

1. Wejdź na [releases.ubuntu.com/24.04](https://releases.ubuntu.com/24.04/).
2. Pobierz plik kończący się na **`desktop-amd64.iso`**, np. `ubuntu-24.04.5.1-desktop-amd64.iso`. Weź wersję **24.04**, a nie 26.04, bo na niej sprawdzono ćwiczenia.
3. Sprawdź sumę kontrolną. To pierwsze ćwiczenie śledcze: w folderze z plikiem otwórz wiersz poleceń i wpisz:

```text
certutil -hashfile ubuntu-24.04.5.1-desktop-amd64.iso SHA256
```

Wynik porównaj z wierszem tego pliku na stronie [SHA256SUMS](https://releases.ubuntu.com/24.04/SHA256SUMS). Ma być identyczny. Inny wynik oznacza uszkodzony plik i trzeba go pobrać jeszcze raz.

## Krok 5. Utwórz maszynę

1. W VMware kliknij **Create a New Virtual Machine**, zostaw **Typical** i kliknij **Next**.
2. Zaznacz **I will install the operating system later**. Dzięki temu zobaczysz dokładnie te ekrany, które opisuje krok 6.
3. Wybierz **Linux**, a z listy **Ubuntu 64-bit**.
4. Nazwa: `Ubuntu-cwiczenia`. Folder zostaw albo wskaż dysk, na którym masz miejsce.
5. Rozmiar dysku: **50** GB. Zostaw **Split virtual disk into multiple files**. Plik rośnie dopiero w miarę używania.
6. Kliknij **Customize Hardware…** i ustaw:

| Pozycja | Ustawienie |
|---|---|
| **Memory** | 6144 MB (przy 16 GB w laptopie) |
| **Processors** | razem 4 rdzenie |
| **New CD/DVD** | **Use ISO image file**, wskaż pobrany plik Ubuntu |
| **Network Adapter** | **NAT** |
| **Display** | odznacz **Accelerate 3D graphics**, bo potrafi zawieszać ekran |

7. Kliknij **Close** i **Finish**. Karta graficzna laptopa nie ma tu znaczenia, bo ćwiczenia jej nie używają.

## Krok 6. Zainstaluj Ubuntu

Kliknij **Power on this virtual machine**. Kliknięcie w okno przenosi mysz do maszyny, a **Ctrl+Alt** ją uwalnia.

1. W czarnym menu wybierz **Try or Install Ubuntu** i poczekaj na pulpit.
2. Język: zostaw **English**. Przykłady w kursie pokazują angielskie komunikaty, a ty przy okazji ćwiczysz słownictwo.
3. Dostępność: **Next**. Klawiatura: **Polish**. Sprawdź w polu testowym literę ą.
4. Internet: połączenie przewodowe jest już gotowe. Prośbę o aktualizację instalatora pomiń (**Skip**).
5. **Install Ubuntu**, potem **Interactive installation**.
6. Programy: **Extended selection**. Dostaniesz też pakiet biurowy do otwierania dokumentów.
7. Dodatki: zaznacz obie opcje.
8. **Erase disk and install Ubuntu**. Chodzi o wirtualny dysk maszyny, a nie o dysk laptopa.
9. Konto: nazwa użytkownika `jan`, hasło krótkie i łatwe do zapamiętania. Zapisz je, bo będziesz je wpisywać często.
10. Strefa: **Warsaw**, potem **Install**. Po kilkunastu minutach kliknij **Restart now**, a na prośbę o wyjęcie płyty naciśnij Enter.

## Krok 7. Programy i pliki jedną komendą

1. **W maszynie** otwórz przeglądarkę Firefox i wejdź na ten kurs, na tę lekcję.
2. Otwórz terminal: **Ctrl+Alt+T**.
3. Skopiuj obie linie i wklej je w terminalu skrótem **Ctrl+Shift+V**. Potem Enter.

```bash
wget {ADRES}/maszyna.sh
bash maszyna.sh
```

Skrypt poprosi o hasło. **Podczas wpisywania nic się nie pokazuje, to normalne.** Potem pracuje sam przez 10–25 minut i na końcu wypisuje listę. Przy każdej pozycji ma być `[OK]`.

| Program | Do czego | Gdzie w kursie |
|---|---|---|
| `exiftool`, `xxd`, `pdfinfo`, `ffprobe`, `mat2` | metadane i zawartość plików | tydzień 2, sprawa 1 |
| Autopsy, Sleuth Kit | obraz dysku i skasowane pliki | tydzień 4, sprawa 2 |
| Wireshark, `tshark`, `nmap`, `dig`, `whois` | sieć i domeny | tygodnie 3–4, sprawa 5 |
| MariaDB, phpMyAdmin, SQLite Browser | bazy danych | tydzień 5, sprawy 3, 7 i 8 |
| `adb`, `yara`, `strings` | telefon i podejrzane pliki | tydzień 8, sprawy 8 i 9 |
| Docker | kontenery | tydzień 9 |

Na Windowsie nie instalujesz nic więcej. PowerShell i Podgląd zdarzeń z lekcji o Windows już tam są.

Braki na liście? Uruchom `bash maszyna.sh` jeszcze raz. Samo sprawdzenie, bez instalowania, to `bash maszyna.sh sprawdz`.

## Krok 8. Zrób migawkę

Migawka (*snapshot*) to punkt powrotu. Gdy coś zepsujesz, wrócisz do niego w minutę.

1. Wyłącz maszynę: w Ubuntu prawy górny róg, **Power Off**.
2. W VMware: **VM → Snapshot → Take Snapshot…**, nazwa `gotowa maszyna`.
3. Powrót: **VM → Snapshot → Revert to Snapshot**. Wszystko, co zrobiono po migawce, zniknie, więc notatki trzymaj też poza maszyną.

Uruchom maszynę ponownie. Od teraz działa wspólne kopiowanie z Windows, a ekran dopasowuje się do okna.

## Na co dzień

- **Pełny ekran:** Ctrl+Alt+Enter. **Uwolnienie myszy:** Ctrl+Alt.
- **Koniec nauki:** **VM → Power → Suspend** zamraża maszynę w bieżącym stanie. Następnego dnia wracasz do tego samego miejsca.
- **Egzamin bez internetu:** **VM → Settings → Network Adapter** i odznacz **Connected**. Po egzaminie zaznacz z powrotem.
- **Prawdziwy malware:** nigdy go tu nie uruchamiaj. Pliki z kursu są nieszkodliwe.

## Gdy coś nie działa

| Objaw | Co zrobić |
|---|---|
| **Account verification is pending** | Broadcom sprawdza konto. Upewnij się, że profil ma pełny adres bez polskich znaków. Do tego czasu użyj VirtualBoxa |
| **VT-x is disabled** albo podobny błąd | włącz wirtualizację w BIOS-ie (krok 1) |
| czarny lub zawieszony ekran | wyłącz maszynę, **Settings → Display**, odznacz **Accelerate 3D graphics** |
| nie działa kopiowanie z Windows | uruchom maszynę ponownie. Jeśli to nie pomoże: `sudo apt install open-vm-tools-desktop` |
| w maszynie nie ma internetu | **Settings → Network Adapter**: zaznacz **Connected** i **NAT** |
| maszyna działa wolno | podłącz ładowarkę i zamknij na Windowsie przeglądarkę oraz gry |
| skrypt kończy się słowem **STOP** | przeczytaj powód w tej samej linii i uruchom skrypt jeszcze raz |

## Plan awaryjny: VirtualBox

Pobierz **VirtualBox** z [virtualbox.org](https://www.virtualbox.org/wiki/Downloads), konto nie jest potrzebne. Kliknij **New**, wskaż ten sam plik Ubuntu i **wyłącz** instalację nienadzorowaną (*Unattended Installation*). Ustaw tę samą pamięć, procesory, dysk i sieć NAT. Dalej idź od kroku 6, bo reszta jest taka sama. Migawki są w zakładce **Snapshots**.

Do tygodnia 2 poradzisz sobie nawet bez maszyny. Komendy przećwiczysz w [terminalu w przeglądarce](#terminal), a przykłady w [Praktyce](#praktyka) pokazują wyniki.

*Kroki sprawdzono w grudniu 2026 r. według dokumentacji [Broadcom](https://knowledge.broadcom.com/external/article/368734/download-desktop-hypervisor-workstation-and-fusion-products) i [Ubuntu](https://ubuntu.com/desktop/docs/en/24.04/tutorial/install-ubuntu-desktop/). Nazwy przycisków mogą się z czasem trochę zmienić.*
