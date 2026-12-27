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
| Wirtualizacja | [Wirtualizacja i kontenery](#lekcja-wirtualizacja) |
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

Zakłada około godziny dziennie, pięć dni w tygodniu. Jeśli czasu jest mniej, skracaj teorię, a nie praktykę.

W zakładce [Praktyka](#praktyka) każda sprawa ma dwie części. Najpierw przerabiasz przykład krok po kroku, a dopiero potem rozwiązujesz podobną sprawę samodzielnie. Egzamin na czas zostaw na koniec.

| Tydzień | Teoria | Praktyka | Angielski |
|---|---|---|---|
| 1 | Komputer, procesor i pamięć, TCP/IP | Instalacja maszyny z Ubuntu, przykład „Pierwsze kroki” | Test na wejściu |
| 2 | Adresacja, maski, routing | Trener podsieci: 10 zadań dziennie | Lekcja: gramatyka i słówka |
| 3 | DNS, WHOIS, telekomunikacja, zarządzanie siecią | Linux: pliki i uprawnienia | Zdania, fiszki: sieci, śledztwo, skróty |
| 4 | Metadane, informatyka śledcza | Sprawy 1 i 2: przykład, potem sprawa | Teksty 1–3 |
| 5 | Szyfrowanie, oszustwa, ataki i obrona | Sprawa 4 (e-maile) | Teksty 4–6 |
| 6 | Bazy danych, programowanie, czytanie kodu | Sprawa 3 (serwis i baza) | Wypowiedzi pisemne |
| 7 | Windows, ślady, telefony | Sprawy 7 i 8 | Uzupełnianie luk |
| 8 | Malware i RAM, wirtualizacja, AI i chmura | Sprawy 5 i 6 | Teksty 7–10 |
| 9 | Kryptowaluty, anonimizacja, OSINT, prawo, raport | Sprawa 9 | Tłumaczenia |
| 10 | Powtórka błędów | Egzaminy na czas | Egzamin próbny |

## Jak uczyć się z jednej lekcji

1. Przeczytaj lekcję i **wpisz każdą komendę własnoręcznie**.
2. Zrób pytania pod lekcją. Przeczytaj wyjaśnienie także wtedy, gdy odpowiedź była dobra.
3. Następnego dnia zacznij od pytań z poprzedniej lekcji.
4. Gdy w próbnym teście masz trzy razy z rzędu co najmniej 32 z 40 punktów, teoria jest gotowa. To zapas 7 punktów ponad próg.

## Taktyka na egzaminie próbnym

- **Teoria:** minuta na pytanie. Pierwszy przebieg to pytania pewne, drugi to reszta. W ostatniej minucie zaznacz cokolwiek w pustych polach.
- **Angielski:** najpierw przeczytaj pytania, dopiero potem tekst. Zostaw co najmniej 12 minut na wypowiedź pisemną.
- **Praktyka:** przeczytaj wszystkie trzy zadania od razu. Zacznij od najłatwiejszego. Jeśli jedno pytanie zabiera ponad 8 minut, przejdź dalej.
