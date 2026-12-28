# Jak uczyć się z tego kursu

## Trzy części, trzy progi

Egzamin próbny ma trzy części, a każda z nich ma własny próg:

| Część | Zadania | Czas | Maksimum | Próg |
|---|---|---|---|---|
| Teoria | 40 pytań, jedna dobra odpowiedź | 40 min | 40 | 25 |
| Angielski IT | teksty, zdania, luki i wypowiedź | 50 min | 40 | 21 |
| Praktyka | 3 zadania po 0–10 pkt | 120 min | 30 | 20 |
| Razem | | 210 min | 110 | 66 |

> **Ważny szczegół:** 25 + 21 + 20 = 66. Kto przejdzie wszystkie trzy progi, automatycznie ma wymagane 66 punktów. Wysoki wynik z teorii nie uratuje słabej praktyki.

Za brak odpowiedzi i za złą odpowiedź jest tyle samo, czyli zero. **Nigdy nie zostawiaj pustego pola.**

**Praktykę rób bez internetu.** Komendy musisz znać albo umieć znaleźć przez `man` i `--help`. W zadaniach wracają: ukryte pliki i uprawnienia, zdjęcia z lokalizacją, pliki ze złym rozszerzeniem, zaszyfrowany ZIP, obraz dysku w Autopsy, wiadomości EML i serwis z bazą w phpMyAdmin.

## Spis tematów

| Temat | Lekcje |
|---|---|
| Protokoły TCP/IP | [TCP/IP, porty, protokoły](#lekcja-tcp-ip) |
| Adresacja IPv4 i IPv6 | [Adres IPv4 i maska podsieci](#lekcja-adresacja-ipv4), [IPv6, LAN, WAN, routing](#lekcja-ipv6-routing) |
| LAN, WAN, routing, maska podsieci | [IPv6, LAN, WAN, routing](#lekcja-ipv6-routing), [Adres IPv4 i maska podsieci](#lekcja-adresacja-ipv4) |
| ISP i ICP | [ISP, ICP, domeny, WHOIS](#lekcja-domeny-whois) |
| Domeny internetowe | [ISP, ICP, domeny, WHOIS](#lekcja-domeny-whois) |
| Serwisy WHOIS | [ISP, ICP, domeny, WHOIS](#lekcja-domeny-whois) |
| Techniki anonimizacji | [Techniki anonimizacji](#lekcja-anonimizacja) |
| OSINT | [OSINT](#lekcja-osint) |
| Metadane plików | [Metadane plików](#lekcja-metadane) |
| Rodzaje telekomunikacji | [Rodzaje telekomunikacji](#lekcja-telekomunikacja) |
| Wyłudzanie i szyfrowanie danych, socjotechnika | [Wyłudzenia i malware](#lekcja-oszustwa), [Szyfrowanie i hashe](#lekcja-szyfrowanie), [Ataki i obrona](#lekcja-ataki-obrona) |
| Kryptowaluty | [Kryptowaluty](#lekcja-kryptowaluty) |
| Wirtualizacja | [Wirtualizacja i kontenery](#lekcja-wirtualizacja), [Maszyna do ćwiczeń](#lekcja-maszyna) |
| Zarządzanie sieciami | [Zarządzanie sieciami](#lekcja-zarzadzanie-siecia) |
| Windows | [Windows](#lekcja-windows), [Windows: ślady i PowerShell](#lekcja-slady-windows) |
| Linux | [Linux: pliki i komendy](#lekcja-linux-podstawy), [Linux: uprawnienia i analiza](#lekcja-linux-uprawnienia) |
| iOS i Android | [iOS i Android](#lekcja-telefony) |
| Bazy danych | [Bazy danych i SQL](#lekcja-bazy-danych) |
| Języki programowania | [Języki programowania](#lekcja-programowanie), [Czytanie kodu](#lekcja-czytanie-kodu) |
| Techniczny język obcy | [Angielski: strategia](#lekcja-angielski), [Angielski: gramatyka i słówka](#lekcja-angielski-gramatyka) |
| Budowa komputera, RAID, sygnały pamięci DRAM | [Podstawy: jak działa komputer](#lekcja-podstawy-komputera), [Procesor, pamięć, procesy](#lekcja-architektura) |
| AI, chmura, Docker, internet rzeczy | [AI, chmura, IoT](#lekcja-ai-chmura-iot), [Wirtualizacja i kontenery](#lekcja-wirtualizacja) |
| Rodzaje ataków, OWASP, reakcja na incydent | [Ataki i obrona](#lekcja-ataki-obrona) |
| Informatyka śledcza, pamięć RAM, analiza malware | [Informatyka śledcza](#lekcja-informatyka-sledcza), [Malware i pamięć RAM](#lekcja-malware-ram) |
| Prawo i dokumentowanie pracy | [Prawo w cyberbezpieczeństwie](#lekcja-prawo), [Od zgłoszenia do raportu](#lekcja-sprawa-raport) |

## Plan na 10 tygodni

Mapa idzie dokładnie tak jak plan, więc wystarczy jechać stacja po stacji. Strona startowa pokazuje zadania na bieżący tydzień.

Licz około **6 godzin tygodniowo**: pięć dni po godzinie i kwadransie, a egzaminy praktyczne w weekend.

Skąd taka kolejność:

- **Linux od pierwszego dnia**, bo praktyka ma najostrzejszy próg: 20 z 30 punktów.
- **Najpierw lekcje, potem sprawa.** Każda sprawa korzysta tylko z tego, co już było.
- **Angielski co tydzień po trochu**, bo słówek nie da się nauczyć w ostatnim tygodniu.
- **Sprawdziany w 4. i 7. tygodniu**, żeby słabe miejsca wyszły, gdy jest jeszcze czas je poprawić.
- **Sprawy 4–9 pierwszy raz na czas.** W planie robisz do nich tylko przykłady, dlatego egzaminy B i C pokazują prawdziwy poziom. Zestaw A to powtórka znanych spraw na szybkość.

## Jak wygląda jeden dzień

| Minuty | Co robisz |
|---|---|
| 10 | [Szybka powtórka](#powtorka): pytania z poprzednich lekcji |
| 45 | jedna lekcja z pytaniami albo jeden przykład lub sprawa |
| 15 | komendy: [terminal](#terminal), maszyna albo [podsieci](#podsieci) |
| 5 | [fiszki](#angielski-fiszki) |

**Mało czasu?** Zostaw powtórkę i fiszki, a lekcję rozłóż na dwa dni. Gdy masz duże zaległości, skracaj w tej kolejności: „Procesor, pamięć, procesy”, „AI, chmura, internet rzeczy”, „Od zgłoszenia do raportu”. W tych lekcjach przeczytaj tylko tabele i zrób pytania. **Nie skracaj Linuksa, sieci ani spraw.**

## Po 10 tygodniach

Nie dokładaj nowych tematów. Żeby niczego nie zapomnieć, wystarczą trzy rzeczy:

1. **Codziennie** 15 minut szybkiej powtórki i jeden przykład w terminalu, z pamięci.
2. **Raz w tygodniu** próba generalna: teoria, angielski i praktyka jednego dnia.
3. **Po każdej próbie** wróć do lekcji, które na stronie startowej są na liście „Tu tracisz najwięcej punktów”.

## Jak uczyć się z jednej lekcji

1. Przeczytaj lekcję i **wpisz każdą komendę własnoręcznie**.
2. Zrób pytania pod lekcją. Przeczytaj wyjaśnienie także wtedy, gdy odpowiedź była dobra.
3. Następnego dnia zacznij od pytań z poprzedniej lekcji.
4. Gdy w próbnym teście masz trzy razy z rzędu co najmniej 32 z 40 punktów, teoria jest gotowa. To zapas 7 punktów ponad próg.

## Taktyka na egzaminie próbnym

- **Teoria:** minuta na pytanie. Pierwszy przebieg to pytania pewne, drugi to reszta. W ostatniej minucie zaznacz cokolwiek w pustych polach.
- **Angielski:** najpierw przeczytaj pytania, dopiero potem tekst. Zostaw co najmniej 12 minut na wypowiedź pisemną.
- **Praktyka:** przeczytaj wszystkie trzy zadania od razu. Zacznij od najłatwiejszego. Jeśli jedno pytanie zabiera ponad 8 minut, przejdź dalej.
