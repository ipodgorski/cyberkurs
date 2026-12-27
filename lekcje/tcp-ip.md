# TCP/IP: jak dane podróżują przez sieć

## Pomysł: warstwy

Wysłanie danych podzielono na warstwy. Każda robi jedną rzecz i nie wtrąca się do pozostałych. Przypomina to list: treść, koperta, adres, ciężarówka.

**Model OSI** dzieli tę pracę na **7 warstw**:

| Warstwa OSI | Nazwa | Co robi | Przykłady | Jednostka |
|---|---|---|---|---|
| 7 | Aplikacji | Usługa dla programu | HTTP, DNS, SMTP, FTP, SSH | dane |
| 6 | Prezentacji | Format, kodowanie, szyfrowanie | TLS*, JPEG | dane |
| 5 | Sesji | Utrzymanie rozmowy | NetBIOS, RPC | dane |
| 4 | Transportowa | Porty, niezawodność | TCP, UDP | segment / datagram |
| 3 | Sieciowa | Adres IP i trasa | IP, ICMP, IPsec | pakiet |
| 2 | Łącza danych | Adres MAC w sieci lokalnej | Ethernet, Wi-Fi, ARP* | ramka |
| 1 | Fizyczna | Kabel, światło, radio | RJ-45, światłowód | bit |

\* TLS i ARP leżą na styku warstw. W testach najczęściej przypisuje się je tak jak w tabeli.

**Urządzenia a warstwy:** koncentrator (hub) powtarza sygnał w warstwie 1, przełącznik (switch) w warstwie 2 czyta adresy MAC, a router w warstwie 3 czyta adresy IP.

Model **TCP/IP** ma cztery warstwy: aplikacji (OSI 5–7), transportową (4), internetową (3) i dostępu do sieci (1–2).

**Enkapsulacja:** dane idą w dół i każda warstwa dokleja swój nagłówek. Odbiorca zdejmuje je w odwrotnej kolejności.

## TCP a UDP

| | TCP | UDP |
|---|---|---|
| Połączenie | nawiązywane przed wysłaniem | brak |
| Gwarancja dostarczenia i kolejności | tak | nie |
| Szybkość | mniejsza | większa |
| Zastosowanie | WWW, poczta, pliki | DNS, rozmowy, gry, QUIC (HTTP/3) |

**Nawiązanie połączenia TCP (three-way handshake):**

1. Klient: `SYN` („chcę rozmawiać”)
2. Serwer: `SYN, ACK` („zgoda, słyszę cię”)
3. Klient: `ACK` („zaczynamy”)

Zakończenie to `FIN` i `ACK`. Flaga `RST` zrywa połączenie natychmiast.

> **W praktyce śledczej:** jeden adres wysyła `SYN` na wiele portów, a w odpowiedzi widać głównie `RST`. To skanowanie portów. Port otwarty odpowiada `SYN, ACK`.

## Porty, które trzeba znać

Port wskazuje usługę na danym komputerze. Zakres to 0–65535, a porty 0–1023 to porty dobrze znane.

| Port | Usługa | Port | Usługa |
|---|---|---|---|
| 20/21 | FTP (dane/sterowanie) | 143 / 993 | IMAP / IMAPS |
| 22 | SSH, SFTP | 389 / 636 | LDAP / LDAPS |
| 23 | Telnet (bez szyfrowania) | 443 | HTTPS |
| 25 | SMTP między serwerami | 445 | SMB (pliki Windows) |
| 465 / 587 | SMTP od klienta | 1433 | MS SQL Server |
| 53 | DNS (UDP i TCP) | 3306 | MySQL / MariaDB |
| 67/68 | DHCP serwer/klient (UDP) | 3389 | RDP (zdalny pulpit) |
| 80 | HTTP | 5432 | PostgreSQL |
| 110 / 995 | POP3 / POP3S | 9001 | częsty port węzłów Tor |
| 123 | NTP (czas, UDP) | 161 | SNMP (UDP) |

## Najważniejsze protokoły pomocnicze

- **ARP**: pyta w sieci lokalnej „kto ma ten adres IP?” i dostaje adres MAC. Atak **ARP spoofing** polega na fałszywych odpowiedziach.
- **ICMP**: komunikaty o błędach. Korzystają z niego `ping` i `traceroute`.
- **DHCP**: przydziela adres IP. Cztery kroki to **DORA**: Discover, Offer, Request, Acknowledge.
- **NAT/PAT**: wiele urządzeń z adresami prywatnymi wychodzi do internetu przez jeden adres publiczny. Router rozróżnia je po portach.
- **CGNAT**: operator robi NAT dla wielu klientów naraz. Aby ustalić abonenta, trzeba mieć **adres IP, port źródłowy i dokładny czas ze strefą czasową**.

## HTTP w minutę

Klient wysyła metodę i ścieżkę, a serwer zwraca kod.

- Metody: `GET` (pobierz), `POST` (wyślij dane), `PUT`, `DELETE`, `HEAD`.
- Kody: `200` OK, `301/302` przekierowanie, `400` złe żądanie, `401` brak uwierzytelnienia (nie zalogowano), `403` zabronione (serwer wie, kim jesteś, ale nie masz uprawnień), `404` nie znaleziono, `500` błąd serwera, `503` usługa niedostępna.
- **HTTPS** to HTTP w tunelu TLS. Podsłuchujący nadal widzi adres IP serwera i zwykle nazwę domeny (pole SNI).

> **Kłódka przy adresie** oznacza szyfrowane połączenie z tą domeną. Nie oznacza, że strona jest uczciwa. Większość stron phishingowych też ma kłódkę.

## Sprawdź samodzielnie

```bash
ping -c 4 1.1.1.1        # czy host odpowiada
traceroute wp.pl         # którędy idą pakiety (Windows: tracert)
ss -tulpn                # jakie porty nasłuchują na tym komputerze
ip neigh                 # tablica ARP (Windows: arp -a)
curl -I https://wp.pl    # same nagłówki odpowiedzi HTTP
```

## Poczta: trzy protokoły

| Protokół | Zadanie | Port z szyfrowaniem |
|---|---|---|
| **SMTP** | **wysyła** pocztę | 465 lub 587 |
| **IMAP** | odbiera, wiadomości zostają na serwerze | 993 |
| **POP3** | odbiera, zwykle pobiera i usuwa z serwera | 995 |

Skojarzenie: **S**MTP to *send*. Przy IMAP treść zabezpieczysz na serwerze, przy POP3 często już tylko na komputerze.

## Jak powstaje połączenie TLS

1. **ClientHello**: przeglądarka podaje wersję TLS, listę szyfrów i nazwę domeny (SNI).
2. **ServerHello**: serwer wybiera szyfr i odsyła swoją część uzgadniania klucza oraz **certyfikat**.
3. Przeglądarka sprawdza certyfikat: domenę, datę ważności, podpis urzędu CA.
4. Obie strony wyliczają ten sam **klucz sesji** i dalej szyfrują symetrycznie.

Aktualne wersje to **TLS 1.2 i 1.3**. SSL oraz TLS 1.0 i 1.1 są przestarzałe. **Perfect Forward Secrecy** oznacza, że nawet kradzież klucza serwera nie odszyfruje starych, nagranych rozmów.

## Co się dzieje po wpisaniu adresu

To ulubione pytanie na rozmowach. Wersja w sześciu krokach:

1. Przeglądarka pyta DNS o adres IP domeny.
2. Komputer sprawdza maskę: serwer jest poza siecią, więc pakiet idzie do bramy (MAC bramy podaje ARP).
3. Router robi NAT i wysyła pakiet do operatora, a routery po drodze wybierają trasę.
4. Powstaje połączenie TCP (SYN, SYN-ACK, ACK) na porcie 443, a potem TLS.
5. Przeglądarka wysyła `GET /`, serwer odpowiada kodem 200 i treścią.
6. Przeglądarka pobiera obrazy, style i skrypty, często z innych serwerów.

## Fragmenty TCP, które bywają w pytaniach

- **Okno (window)**: ile danych można wysłać bez czekania na potwierdzenie.
- **Numer sekwencyjny**: pozwala złożyć segmenty we właściwej kolejności.
- **MTU**: największy pakiet w sieci. W Ethernecie **1500 bajtów**.
- **Suma kontrolna**: wykrywa przypadkowe uszkodzenie, ale nie celową zmianę.
- Nagłówek TCP ma co najmniej 20 bajtów, UDP zawsze **8**.
- Porty **1024–49151** są zarejestrowane, a **49152–65535** dynamiczne, używane po stronie klienta.
