# Komputer w środku: procesor, pamięć, procesy

To pogłębienie poprzedniej lekcji. Pytania z budowy komputera bywają zaskakująco szczegółowe, na przykład o sygnały sterujące pamięci DRAM.

## Z czego składa się procesor

Większość komputerów działa według **architektury von Neumanna**: program i dane leżą w tej samej pamięci. W **architekturze harwardzkiej** mają osobne pamięci (spotykane w mikrokontrolerach).

| Część CPU | Co robi |
|---|---|
| **ALU** | liczy: dodawanie, porównania, operacje logiczne |
| **Jednostka sterująca (CU)** | dekoduje rozkazy i kieruje resztą |
| **Rejestry** | kilkadziesiąt bardzo szybkich komórek na bieżące dane |
| **Licznik rozkazów** (PC, w x86: IP) | wskazuje następny rozkaz |

**Cykl rozkazowy:** pobierz → dekoduj → wykonaj → zapisz (*fetch, decode, execute, write back*).

**Magistrale:** adresowa (gdzie), danych (co), sterująca (odczyt czy zapis).

- Adres 32-bitowy obejmuje najwyżej **4 GiB** pamięci. Dlatego dziś standardem jest 64 bity.
- **CISC** (x86, Intel i AMD): wiele złożonych rozkazów. **RISC** (ARM, w telefonach i komputerach Apple): mniej, prostszych.
- Pierwszy mikroprocesor Intela to **4004** z 1971 r., 4-bitowy. Rodzinę x86 zaczął **8086** z 1978 r. Procesory x86 są **little-endian**.

## DRAM pod lupą

Pamięć DRAM to tablica wierszy i kolumn. W każdej komórce jest jeden kondensator i jeden tranzystor.

1. Sygnał **RAS#** (Row Address Strobe) zatwierdza adres **wiersza**.
2. Sygnał **CAS#** (Column Address Strobe) zatwierdza adres **kolumny**.
3. **WE#** (Write Enable) mówi, czy to zapis. **CS#** wybiera układ.

- **CL (CAS Latency)** to liczba taktów od podania kolumny do pojawienia się danych. Mniej znaczy szybciej.
- Kondensatory tracą ładunek, więc każdy wiersz jest **odświeżany** co najwyżej co 64 ms.
- **DDR** przesyła dane na obu zboczach sygnału zegara, czyli dwa razy na takt.
- **ECC** wykrywa i poprawia pojedyncze błędne bity. Używa się jej w serwerach.

**Hierarchia pamięci**, od najszybszej: rejestry → L1 → L2 → L3 → RAM → SSD → HDD → taśma. Im szybsza, tym mniejsza i droższa.

> **Dla śledczego:** po odcięciu prądu zawartość RAM znika w ciągu sekund, a po silnym schłodzeniu kości po minutach. Na tym polega atak **cold boot**.

## Bramki logiczne

| A | B | AND | OR | XOR | NAND | NOR |
|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 1 | 1 |
| 0 | 1 | 0 | 1 | 1 | 1 | 0 |
| 1 | 0 | 0 | 1 | 1 | 1 | 0 |
| 1 | 1 | 1 | 1 | 0 | 0 | 0 |

**AND** daje 1 tylko wtedy, gdy oba wejścia mają 1. **OR** daje 1, gdy choć jedno wejście ma 1. **XOR** daje 1, gdy bity są różne, więc 1 XOR 1 = 0. **NOT** odwraca bit, a **NAND** i **NOR** to odwrócone AND i OR.

XOR ma ważną cechę: użyty dwa razy z tym samym kluczem oddaje oryginał. `1010 XOR 0110 = 1100`, a `1100 XOR 0110 = 1010`. Dlatego prosty malware ukrywa nim teksty, a szyfry używają go w środku.

Operacja AND z maską wyznacza też adres sieci: bity hosta zostają wyzerowane.

## Procesy i wątki

- **Program** to plik na dysku. **Proces** to program uruchomiony, z własną pamięcią i numerem **PID**.
- **Wątek (thread)** działa wewnątrz procesu i dzieli z innymi wątkami jego pamięć.
- **Planista (scheduler)** przydziela procesorowi kolejne zadania. *Round robin* daje każdemu równy kawałek czasu.
- **Wyścig (race condition)**: wynik zależy od tego, który wątek zdąży pierwszy. Chroni przed tym blokada (**mutex**, semafor).
- **Zakleszczenie (deadlock)**: dwa procesy czekają na siebie nawzajem i żaden nie ruszy.
- **Przerwanie (interrupt)**: sprzęt prosi procesor o uwagę, np. po naciśnięciu klawisza. **DMA** pozwala urządzeniu pisać do pamięci bez udziału procesora.

**Pamięć wirtualna.** Każdy proces widzi własną, ciągłą przestrzeń adresów podzieloną na **strony** (zwykle 4 KB). Gdy RAM-u brakuje, system odkłada strony na dysk: w Windows do `pagefile.sys`, w Linuksie do **swap**. Mogą tam zostać fragmenty haseł i dokumentów.

**Tryb jądra i użytkownika.** Jądro ma pełny dostęp do sprzętu (*ring 0*). Zwykły program działa w *ring 3* i prosi jądro o pomoc przez **wywołania systemowe** (system calls).

## Złącza, które trzeba kojarzyć

| Złącze | Przepustowość i użycie |
|---|---|
| SATA III | 6 Gb/s, dyski HDD i SSD 2,5" |
| NVMe (PCIe) | kilka do kilkunastu GB/s, dyski M.2 |
| USB 2.0 / 3.2 / USB4 | 480 Mb/s / 5–20 Gb/s / do 40 Gb/s i więcej |
| Thunderbolt 3 i 4 | 40 Gb/s, wtyk USB-C |
| HDMI, DisplayPort | obraz i dźwięk |
| RJ-45 / RJ-11 | sieć Ethernet / telefon |

## Kompresja i rozmiar

- **Bezstratna**: po rozpakowaniu dane są identyczne. ZIP, 7z, PNG, FLAC.
- **Stratna**: część szczegółów przepada na zawsze. JPEG, MP3, H.264.

**Policz rozmiar obrazu bez kompresji:** szerokość × wysokość × bajty na piksel. Dla 1920 × 1080 i 24 bitów koloru: 1920 × 1080 × 3 = 6 220 800 bajtów, czyli ok. **6,2 MB**.
