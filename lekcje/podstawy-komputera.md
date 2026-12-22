# Podstawy: jak działa komputer

Na tych podstawach stoi cała reszta kursu, a w egzaminie próbnym zawsze trafia się kilka takich pytań.

## Bity, bajty i systemy liczbowe

Komputer przechowuje wszystko jako zera i jedynki. **Bit** to jedna cyfra, **bajt** to 8 bitów, czyli 256 możliwych wartości (0–255).

- 1 kB = 1000 bajtów, a 1 KiB = 1024 bajty. Windows pokazuje „GB”, licząc przez 1024, dlatego dysk 1 TB widać jako ok. 931 GB.
- Prędkość łącza podaje się w **bitach** na sekundę, rozmiar pliku w **bajtach**. Łącze 100 Mb/s pobiera najwyżej 12,5 MB/s.

**Zamiana na dziesiętny.** Każda pozycja bajtu ma wagę: 128, 64, 32, 16, 8, 4, 2, 1. Dodaj wagi tam, gdzie stoi jedynka.

`11000000` = 128 + 64 = **192**

**Zamiana na dwójkowy.** Odejmuj po kolei największe wagi: 172 = 128 + 32 + 8 + 4, czyli `10101100`.

**Szesnastkowy (hex)** ma cyfry 0–9 i A–F. Jedna cyfra to 4 bity, więc bajt to dwie cyfry: `11111111` = `FF` = 255. W hex zapisuje się adresy MAC, sumy kontrolne i zawartość plików.

**Kolejność bajtów (endianness):**
- **little-endian**: najmłodszy bajt na początku. Tak robią procesory Intel i AMD (x86).
- **big-endian**: najstarszy bajt na początku. Tak zapisuje się liczby w protokołach sieciowych („network byte order”).

Liczba `0x12345678` w little-endian leży w pamięci jako `78 56 34 12`.

## Kodowanie znaków

- **ASCII**: 7 bitów, 128 znaków, bez polskich liter.
- **UTF-8**: 1–4 bajty na znak, zgodne z ASCII. Litera „ą” zajmuje 2 bajty.
- **Base64**: zapis dowolnych danych przy pomocy 64 znaków, często zakończony `=`. **To nie jest szyfrowanie**, każdy może je odwrócić.

## Podzespoły

| Element | Za co odpowiada |
|---|---|
| CPU | Wykonuje rozkazy. Rdzeń (core), wątek (thread), taktowanie w GHz |
| Cache L1/L2/L3 | Bardzo szybka pamięć przy procesorze. L1 jest najmniejsza i najszybsza |
| RAM | Pamięć robocza, **ulotna** (volatile): po odcięciu zasilania dane znikają |
| ROM / flash | Pamięć **nieulotna**. Trzyma m.in. firmware UEFI |
| HDD | Dysk z wirującymi talerzami |
| SSD | Pamięć flash. Polecenie TRIM czyści skasowane bloki, więc odzysk danych jest trudniejszy niż z HDD |
| GPU | Tysiące prostych rdzeni: grafika, AI, łamanie haseł |

**DRAM** (zwykły RAM) wymaga ciągłego odświeżania, bo dane trzymają kondensatory. **SRAM** (cache) odświeżania nie potrzebuje, jest szybsza i droższa.

**Start komputera:** UEFI/BIOS sprawdza sprzęt (POST) → program rozruchowy (bootloader, np. GRUB) → jądro systemu → usługi → logowanie.

## RAID, czyli kilka dysków jak jeden

| Poziom | Jak działa | Min. dysków | Ile dysków może paść | Pojemność |
|---|---|---|---|---|
| RAID 0 | Dane dzielone między dyski (striping) | 2 | 0 | suma |
| RAID 1 | Lustro (mirroring) | 2 | wszystkie oprócz jednego | jeden dysk |
| RAID 5 | Paski i jedna parzystość | 3 | 1 | n − 1 dysków |
| RAID 6 | Paski i dwie parzystości | 4 | 2 | n − 2 dysków |
| RAID 10 | Paski z luster | 4 | po jednym w każdej parze | połowa |

> **Zapamiętaj:** RAID chroni przed awarią dysku, ale **nie jest kopią zapasową**. Skasowany lub zaszyfrowany plik znika ze wszystkich dysków jednocześnie. Dla kopii działa zasada 3-2-1: trzy kopie, dwa nośniki, jedna poza firmą.

## Partycje i systemy plików

- **MBR**: starszy schemat, do 2 TB i 4 partycje podstawowe. **GPT**: nowszy, do 128 partycji w Windows, wymagany przez Windows do startu z UEFI.
- System plików mówi, gdzie leży plik i jakie ma atrybuty:

| System plików | Gdzie | Cechy |
|---|---|---|
| FAT32 | pendrive | plik do 4 GB, brak uprawnień |
| exFAT | pendrive, karty SD | duże pliki |
| NTFS | Windows | uprawnienia, dziennik, tablica MFT, strumienie ADS |
| ext4 | Linux | i-węzły (inode), dziennik |
| APFS | Apple od 2017 r. | szyfrowanie, migawki. Zastąpił HFS+ |

**Co się dzieje przy usuwaniu pliku?** System zwykle tylko oznacza miejsce jako wolne. Treść zostaje, dopóki coś jej nie nadpisze. Dlatego zabezpieczonego nośnika nie wolno używać, a pracuje się na kopii.

## Sztuczna inteligencja w pigułce

- **Uczenie maszynowe (ML)**: program znajduje reguły w danych, zamiast mieć je wpisane.
- **Nadzorowane**: dane mają etykiety (spam / nie spam). **Nienadzorowane**: model sam szuka grup. **Ze wzmocnieniem**: uczy się z nagród i kar.
- **Sieć neuronowa** to warstwy połączonych jednostek z wagami. **Deep learning** oznacza wiele warstw.
- **LLM** to duży model językowy. Generuje tekst, przewidując kolejne tokeny. Może **halucynować**, czyli podać fałsz z pełną pewnością.
- **Przeuczenie (overfitting)**: model świetny na danych treningowych, słaby na nowych.
- **Prompt injection**: wrogie polecenie ukryte w treści, którą czyta model.
- **Deepfake**: syntetyczny głos, obraz lub film. Używany np. w fałszywych reklamach inwestycyjnych i w telefonach „od szefa”.
