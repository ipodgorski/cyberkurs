# ISP, ICP, domeny i WHOIS

## ISP i ICP

- **ISP** (Internet Service Provider) daje **dostęp** do internetu, np. Orange, UPC/Play, Netia, lokalna sieć osiedlowa. ISP wie, który abonent miał dany adres IP w danej chwili.
- **ICP** (Internet Content Provider) dostarcza **treść lub usługę**: portal, serwis aukcyjny, platforma wideo, hosting. ICP ma logi: kto, kiedy i z jakiego IP się zalogował.

> **Typowa ścieżka w sprawie:** ICP (np. portal ogłoszeniowy) podaje adres IP i czas logowania → baza RIPE wskazuje, do którego ISP należy ten adres → ISP wskazuje abonenta. Abonent to jeszcze nie sprawca. Z jednego łącza korzysta wiele osób.

## Kto rozdaje adresy i nazwy

- **ICANN / IANA**: koordynują nazwy i numery na świecie.
- **RIR**: regionalne rejestry adresów IP. **RIPE NCC** (Europa, Bliski Wschód, część Azji), ARIN (Ameryka Płn.), APNIC (Azja i Pacyfik), LACNIC (Ameryka Łac.), AFRINIC (Afryka).
- **Rejestr (registry)** prowadzi końcówkę. Dla `.pl` jest to **NASK**.
- **Rejestrator (registrar)** sprzedaje domeny klientom.
- **Abonent (registrant)** to ten, kto domenę wykupił.

## Budowa nazwy

Czytaj **od prawej do lewej**: `poczta.firma.com.pl`

- `.pl` to **TLD**, domena najwyższego poziomu (krajowa, ccTLD). `.com`, `.org`, `.info` to gTLD.
- `com.pl` to domena drugiego poziomu używana jako końcówka.
- `firma.com.pl` to domena, którą ktoś wykupił.
- `poczta` to subdomena, którą właściciel tworzy dowolnie.

> **Pułapka phishingowa:** w adresie `bank.pl.logowanie-24.com` właścicielem jest ten, kto kupił `logowanie-24.com`. Początek „bank.pl” nic nie znaczy. Szukaj ostatniej kropki przed pierwszym pojedynczym ukośnikiem.

Inne sztuczki: **typosquatting** (`gooogle.pl`), **homografy** (litera z innego alfabetu; w zapisie technicznym widać wtedy `xn--…`, czyli Punycode), skracacze linków.

## DNS: książka telefoniczna internetu

DNS zamienia nazwę na adres IP. Kolejność pytania:

1. pamięć podręczna komputera i plik `hosts`
2. serwer DNS operatora lub wybrany (np. 1.1.1.1), czyli **resolver**
3. resolver pyta serwery główne (**root**), potem serwery TLD, na końcu serwer **autorytatywny** domeny

| Rekord | Co zawiera |
|---|---|
| A / AAAA | adres IPv4 / IPv6 |
| CNAME | alias innej nazwy |
| MX | serwer pocztowy |
| NS | serwery DNS domeny |
| TXT | dowolny tekst, m.in. **SPF**, **DKIM**, **DMARC** |
| PTR | odwrotnie: z IP na nazwę |
| SOA | dane administracyjne strefy |

**TTL** rekordu mówi, ile sekund wolno trzymać odpowiedź w pamięci.

**DNSSEC** podpisuje odpowiedzi, więc wykryjesz podróbkę. Nie szyfruje. Szyfrują **DoH** i **DoT**.

## WHOIS i RDAP

**WHOIS** (port 43) odpowiada na pytanie: kto zarządza domeną lub adresem IP. Pokazuje rejestratora, daty utworzenia i wygaśnięcia oraz serwery DNS. Od czasu RODO dane osób fizycznych są zwykle ukryte.

**RDAP** to następca WHOIS: działa przez HTTPS i zwraca JSON. Dla domen gTLD ICANN [zakończył obowiązek prowadzenia WHOIS w styczniu 2025 r.](https://icann.org/en/announcements/details/icann-update-launching-rdap-sunsetting-whois-27-01-2025-en), a [NASK uruchomił RDAP dla .pl w marcu 2025 r.](https://dns.pl/en/news/RDAP-in-NASK)

```bash
whois example.com          # dane domeny
whois 193.0.6.139          # do kogo należy adres IP
dig example.com A +short   # adres IP domeny
dig example.com MX         # serwery pocztowe
dig -x 193.0.6.139         # rekord PTR (Windows: nslookup)
```

**Na co patrzeć w WHOIS przy podejrzanej domenie:**
1. Data utworzenia. Sklep „z 20-letnią tradycją” i domena sprzed 9 dni to sygnał alarmowy.
2. Rejestrator. Do niego kieruje się wniosek o dane abonenta.
3. Serwery DNS i adres IP. Ten sam serwer może obsługiwać kolejne fałszywe sklepy.

## Czytaj wynik WHOIS

```text
Domain Name: SUPER-OKAZJE24.EXAMPLE
Creation Date: 2026-05-02T09:14:55Z
Registry Expiry Date: 2027-05-02T09:14:55Z
Registrar: Tani Rejestrator Sp. z o.o.
Domain Status: clientTransferProhibited
Name Server: NS1.UKRYTY-DNS.EXAMPLE
Registrant: REDACTED FOR PRIVACY
```

- Domena istnieje od 2 maja 2026 r. i kupiono ją na rok.
- `clientTransferProhibited` to zwykła blokada przeniesienia. `clientHold` lub `serverHold` oznacza, że domena **nie działa**.
- `REDACTED FOR PRIVACY`: dane abonenta zna rejestrator.
- `Z` na końcu czasu to **UTC**. Polska latem ma dwie godziny więcej.

Dla adresu IP patrz na pola `inetnum` (zakres), `netname`, `country`, `org` i **`abuse-mailbox`**, czyli adres do zgłoszeń. `AS` z numerem to sieć operatora, np. AS5617 to Orange Polska.

## Życie domeny

rejestracja → odnowienie co rok → wygaśnięcie → okres na odzyskanie → usunięcie i powrót do sprzedaży.

- **Przechwycenie wygasłej domeny**: nowy właściciel dostaje też pocztę wysyłaną na stare adresy.
- **Fast flux**: adres IP domeny zmienia się co kilka minut, aby utrudnić blokadę.
- **DGA**: malware sam wylicza setki losowych nazw domen i próbuje się połączyć.
- **Lista ostrzeżeń CERT Polska**: operatorzy blokują domeny, które wyłudzają dane.

## Hosting i CDN

| Rodzaj | Co oznacza dla ustaleń |
|---|---|
| Współdzielony | na jednym IP setki obcych stron |
| VPS | własna maszyna wirtualna u firmy hostingowej |
| Dedykowany | cały serwer dla jednego klienta |
| **Bulletproof** | firma świadomie ignoruje zgłoszenia |
| **CDN** (np. Cloudflare) | widać adres pośrednika, a prawdziwy serwer jest ukryty |

**IXP** to punkt wymiany ruchu między operatorami. **Peering** to bezpośrednia wymiana ruchu między dwiema sieciami, a **tranzyt** to płatny dostęp do reszty internetu.
