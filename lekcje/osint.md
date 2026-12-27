# OSINT: wywiad z otwartych źródeł

**OSINT** (Open Source Intelligence) to zbieranie i analiza informacji **legalnie i publicznie dostępnych**. Granica jest prosta: jeśli trzeba złamać lub obejść zabezpieczenie albo zalogować się na cudze konto, to już nie OSINT, tylko przestępstwo z art. 267 k.k.

Pokrewne skróty: HUMINT (od ludzi), SIGINT (z sygnałów), GEOINT (z obrazów i map), SOCMINT (z mediów społecznościowych).

## Cykl pracy

1. **Pytanie.** Co dokładnie trzeba ustalić?
2. **Zbieranie.** Gdzie to może być?
3. **Przetwarzanie.** Porządek, tłumaczenie, usunięcie dubli.
4. **Analiza.** Co z tego wynika? Potwierdź w dwóch niezależnych źródłach.
5. **Raport.** Fakty osobno, wnioski osobno, źródło i czas przy każdej informacji.

**Pasywny** OSINT nie dotyka celu (wyszukiwarka, archiwum). **Aktywny** zostawia ślad (wejście na stronę celu, zaproszenie do znajomych).

## Operatory wyszukiwarki (Google dorks)

| Operator | Działanie | Przykład |
|---|---|---|
| `"..."` | dokładna fraza | `"jan przykładowy" gdańsk` |
| `site:` | tylko ta domena | `site:gov.pl raport` |
| `filetype:` | typ pliku | `filetype:pdf regulamin` |
| `intitle:` | słowo w tytule | `intitle:"index of"` |
| `inurl:` | słowo w adresie | `inurl:login` |
| `-` | wyklucz | `jaguar -samochód` |
| `OR` | jedno lub drugie | `faktura OR rachunek` |
| `before:` / `after:` | data | `after:2026-01-01` |

## Źródła według tego, co masz

**Osoba lub pseudonim:** media społecznościowe, wyszukiwanie tego samego nicku w wielu serwisach (Sherlock, WhatsMyName), stare fora.

**Firma w Polsce:** **KRS** (spółki, fundacje, stowarzyszenia i ich władze), **CEIDG** (jednoosobowe działalności gospodarcze), **REGON** (numer w rejestrze statystycznym), Biała Lista podatników VAT, Elektroniczne Księgi Wieczyste (po numerze), Monitor Sądowy i Gospodarczy.

**Domena lub IP:** WHOIS/RDAP, `dig`, **crt.sh** (certyfikaty zdradzają subdomeny), **Shodan** i **Censys** (urządzenia widoczne z internetu), VirusTotal, urlscan.io, Wayback Machine (dawny wygląd strony).

**Adres e-mail:** Have I Been Pwned pokaże, w jakich wyciekach wystąpił.

**Zdjęcie:** wyszukiwanie obrazem (Google Lens, Yandex, TinEye), metadane EXIF, geolokalizacja.

**Narzędzia zbiorcze:** Maltego (graf powiązań), theHarvester (adresy e-mail i hosty), SpiderFoot, OSINT Framework (katalog źródeł).

## Geolokalizacja zdjęcia krok po kroku

1. Sprawdź EXIF. Komunikatory i portale zwykle go usuwają.
2. Wypisz szczegóły: język szyldów, tablice rejestracyjne, strona jazdy, słupy, rośliny, linia gór.
3. Wyszukaj obrazem całość, a potem same wycinki.
4. Zawęź na mapie i porównaj ze Street View.
5. Ustal porę dnia po kierunku i długości cienia (SunCalc).

## Bezpieczeństwo osoby, która szuka

- Osobna maszyna wirtualna i osobna przeglądarka. Nigdy prywatne konto.
- Pamiętaj, że LinkedIn i podobne serwisy pokazują, kto oglądał profil.
- Nie klikaj linków celu z łącza służbowego. Zdradzisz adres IP urzędu.
- **Dokumentuj od razu**: pełny adres, data i godzina ze strefą, zrzut całej strony, hash zapisanego pliku. Jutro strony może nie być.

> W pracy śledczej obowiązują przepisy o pracy operacyjnej i ochronie danych. Prywatne sprawdzanie ludzi „z ciekawości” kończy się odpowiedzialnością.

## Więcej źródeł, które warto znać

| Czego szukasz | Gdzie |
|---|---|
| Samolot | Flightradar24, ADS-B Exchange |
| Statek | MarineTraffic, VesselFinder |
| Pojazd w Polsce | historiapojazdu.gov.pl (numer rejestracyjny, VIN, data pierwszej rejestracji) |
| Nieruchomość | Geoportal (działka), Elektroniczne Księgi Wieczyste (po numerze księgi) |
| Beneficjent firmy | CRBR, czyli rejestr beneficjentów rzeczywistych (zasady dostępu się zmieniają) |
| Przetargi i wyroki | Biuletyn Zamówień Publicznych, portale orzeczeń |
| Zdjęcia satelitarne | Google Earth (historyczne), Copernicus |
| Podobne strony | wyszukiwanie po favikonie, identyfikatorze reklam lub analityki |
| Kod i klucze | GitHub, wyszukiwarki repozytoriów |

**Od adresu e-mail do osoby:** nazwa przed `@` jako pseudonim → wycieki → konta w serwisach (Epieos, Holehe) → zdjęcie profilowe → wyszukiwanie obrazem.

**Od numeru telefonu:** format i kraj, komunikatory (zdjęcie i nazwa), ogłoszenia, portale z opiniami o numerach.

## Czy źródło jest wiarygodne

Skala używana przez analityków ma dwie części: źródło od **A** (całkowicie pewne) do **F** (nie da się ocenić) i informacja od **1** (potwierdzona) do **6** (nie da się ocenić). `B2` oznacza zwykle wiarygodne źródło i prawdopodobnie prawdziwą informację.

Sprawdź po kolei:

1. Kto to opublikował **pierwszy**? Setka kopii to nadal jedno źródło.
2. Czy zdjęcie nie jest starsze niż opisywane zdarzenie? Pomoże wyszukiwanie obrazem.
3. Czy konto nie powstało tydzień temu?
4. Co mówi źródło niezależne?

**Sockpuppet** to fikcyjne konto do obserwacji. W prywatnych śledztwach łamie regulaminy serwisów, a w pracy wymaga zgody i podstawy prawnej.
