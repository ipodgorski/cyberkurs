# Prawo w cyberbezpieczeństwie

Znajomość przepisów przydaje się przy każdej analizie i na rozmowie o pracę. **Przed użyciem sprawdź aktualne brzmienie przepisów** w [ISAP](https://isap.sejm.gov.pl).

## Kodeks karny: przestępstwa komputerowe

| Artykuł | Czyn | Kara więzienia |
|---|---|---|
| **267** | nielegalny dostęp do informacji lub systemu, podsłuch | do 2 lat* |
| **268 § 2** | niszczenie lub utrudnianie dostępu do zapisu na nośniku | do 3 lat |
| **268a** | niszczenie lub zmiana danych, utrudnianie dostępu | do 3 lat |
| **269** | dane ważne dla obronności, administracji, komunikacji | 6 mies.–8 lat |
| **269a** | zakłócenie pracy systemu lub sieci (np. DDoS) | 3 mies.–5 lat |
| **269b** | wytwarzanie i udostępnianie narzędzi oraz haseł | 3 mies.–5 lat |
| **269c** | nie podlega karze badacz, który szuka luk, zgłasza je od razu i nie szkodzi | wyłączenie |
| **286** | oszustwo: wprowadzenie **człowieka** w błąd | 6 mies.–8 lat |
| **287** | oszustwo komputerowe: wpływ na **dane** lub ich przetwarzanie | 3 mies.–5 lat |
| **190a § 2** | podszywanie się (kradzież tożsamości) | 6 mies.–8 lat |

\* W art. 267 możliwa jest też grzywna lub ograniczenie wolności.

Czyny z art. 267, 268, 268a i 190a § 2 ściga się **na wniosek pokrzywdzonego**. Źródło: [rozdział XXXIII k.k.](https://arslege.pl/kodeks-karny/k1/s211/) i [art. 287](https://arslege.pl/kodeks-karny/k1/a327/).

> **286 czy 287?** Ofiara sama wpisała kod BLIK, bo uwierzyła oszustowi: 286. Sprawca bez wiedzy ofiary zmienił dane w systemie, żeby zyskać: 287.

Inne: art. 200a (nawiązywanie kontaktu z małoletnim przez internet), art. 202 (treści przedstawiające seksualne wykorzystywanie małoletnich), art. 299 (pranie pieniędzy), art. 270 (fałszerstwo dokumentu).

## Dowody cyfrowe w k.p.k.

- **Art. 217**: żądanie wydania rzeczy i jej zatrzymanie.
- **Art. 218**: korespondencja i dane u operatorów, na postanowienie sądu lub prokuratora.
- **Art. 218a**: dostawca musi **niezwłocznie zabezpieczyć dane** na czas z postanowienia, [najwyżej 90 dni](https://arslege.pl/obowiazek-zabezpieczenia-danych-informatycznych-na-zadanie-sadu-lub-prokuratora/k13/a2384).
- **Art. 219**: przeszukanie. **Art. 236a**: przepisy o przeszukaniu i zatrzymaniu rzeczy stosuje się odpowiednio do systemów i danych informatycznych.

Logi znikają po tygodniach, dlatego żądanie zabezpieczenia wysyła się od razu, a formalności uzupełnia później.

## Prawo międzynarodowe i unijne

- **Konwencja budapeszteńska (2001)**: pierwszy traktat o cyberprzestępczości. Obejmuje typy przestępstw, szybkie zabezpieczanie danych i sieć kontaktową 24/7. Kandydaci wspominali o pytaniu z tego tematu.
- **Europol**, a w nim **EC3** (Europejskie Centrum ds. Walki z Cyberprzestępczością) w Hadze. **Eurojust**: współpraca prokuratur. **Interpol**: cały świat.
- **END** (europejski nakaz dochodzeniowy) i **MLA** (pomoc prawna) służą do zdobywania dowodów z zagranicy.
- **NIS2** i ustawa o krajowym systemie cyberbezpieczeństwa: [nowelizacja obowiązuje od 3 kwietnia 2026 r.](https://www.gov.pl/web/cyfryzacja/nowelizacja-ustawy-o-krajowym-systemie-cyberbezpieczenstwa-zaczyna-obowiazywac) i dzieli podmioty na kluczowe i ważne.
- **RODO**: naruszenie ochrony danych zgłasza się do Prezesa UODO w ciągu **72 godzin**. **DSA**: obowiązki platform internetowych. **AI Act**: zasady dla sztucznej inteligencji.

## Jak łączy się to w sprawie: przykład

Ktoś kupił telefon na portalu i zapłacił na fałszywej stronie.

1. **Przyjęcie zawiadomienia**: link, zrzuty, potwierdzenie przelewu, pełne nagłówki wiadomości, dokładny czas.
2. **Pilne**: bank (blokada środków), portal i hosting (zabezpieczenie logów).
3. **Domena**: WHOIS, rejestrator, serwer, inne domeny na tym samym IP.
4. **Portal**: konto sprzedawcy, adresy IP, porty i godziny logowań.
5. **Operator**: abonent tych adresów, dane numeru telefonu.
6. **Pieniądze**: konto słupa, dalsze przelewy, giełda kryptowalut.
7. **Łączenie spraw**: ten sam portfel, telefon lub szablon strony w innych zgłoszeniach.
8. **Realizacja**: przeszukanie, zabezpieczenie sprzętu, analiza kopii.
