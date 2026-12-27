# Ataki i obrona krok po kroku

## Podatność, zagrożenie, ryzyko

| Pojęcie | Znaczenie | Przykład |
|---|---|---|
| **Podatność** (vulnerability) | słabość systemu | stara wersja serwera WWW |
| **Zagrożenie** (threat) | co może ją wykorzystać | grupa ransomware |
| **Exploit** | kod lub sposób, który z niej korzysta | gotowy skrypt |
| **Ryzyko** (risk) | prawdopodobieństwo razy skutek | przestój firmy na tydzień |

- **CVE** to numer konkretnej podatności, np. CVE-2021-44228 (Log4Shell). **CWE** to rodzaj błędu.
- **CVSS** ocenia wagę od 0 do 10. Od **9,0** podatność jest krytyczna, od 7,0 wysoka.

## Siedem etapów ataku

Model **Cyber Kill Chain** pokazuje, gdzie można atak przerwać:

1. **Rozpoznanie** (reconnaissance): zbieranie informacji o celu
2. **Uzbrojenie** (weaponization): przygotowanie pliku lub exploita
3. **Dostarczenie** (delivery): e-mail, strona, pendrive
4. **Wykorzystanie** (exploitation): kod się uruchamia
5. **Instalacja** (installation): sprawca zostaje w systemie na stałe
6. **Dowodzenie** (command and control): połączenie z serwerem C2
7. **Działanie** (actions on objectives): kradzież, szyfrowanie, zniszczenie

**MITRE ATT&CK** to szczegółowy katalog zachowań sprawców. **Taktyka** mówi *po co* (np. zdobycie haseł), a **technika** *jak* (np. T1566 to phishing). Dzięki wspólnym numerom raporty z różnych krajów da się porównać.

**Ruch boczny (lateral movement)** to przechodzenie z komputera na komputer. **Eskalacja uprawnień** to zdobycie praw administratora.

## Ataki w sieci

| Atak | Na czym polega | Obrona |
|---|---|---|
| ARP spoofing | fałszywe odpowiedzi ARP kierują ruch przez sprawcę | dynamiczna inspekcja ARP, szyfrowanie |
| DNS spoofing | podrobiona odpowiedź DNS | DNSSEC, DoH |
| SYN flood | tysiące niedokończonych połączeń TCP | SYN cookies |
| Wzmocniony DDoS | małe zapytanie z adresem ofiary, wielka odpowiedź (DNS, NTP) | filtrowanie u operatora |
| Fałszywy DHCP | sprawca rozdaje własną bramę | DHCP snooping |
| MAC flooding | przepełnienie tablicy przełącznika | port security |
| Deauth | wyrzucanie urządzeń z Wi-Fi | WPA3, ramki chronione (PMF) |
| Replay | ponowne wysłanie przechwyconej wiadomości | znacznik czasu, liczba jednorazowa (nonce) |

## Ataki na strony WWW

**OWASP Top 10** to lista najważniejszych zagrożeń aplikacji. W [wydaniu z 2025 r.](https://owasp.org/Top10/2025/0x00_2025-Introduction/) na pierwszym miejscu jest błędna kontrola dostępu.

| Atak | Na czym polega | Co widać w logach lub adresie |
|---|---|---|
| **SQL injection** | polecenie do bazy wpisane w formularz | `%27`, `UNION SELECT`, `OR 1=1` |
| **XSS** | skrypt wstawiony na stronę, działa u innych | `<script>`, `onerror=` w parametrze |
| **Path traversal** | wyjście z katalogu strony do innych plików serwera | `../../etc/shadow` |
| **IDOR** | zmiana numeru w adresie, a serwer nie sprawdza, czy dokument jest twój. To błąd kontroli dostępu | `/zamowienie?nr=51`, `52`, `53`… |
| **Wstrzyknięcie poleceń** | polecenie systemu dopisane do parametru | `;id`, `&&whoami` |
| **SSRF** | serwer sam łączy się z adresem podanym przez sprawcę | adres wewnętrzny, np. `169.254.169.254` |
| **Wgranie webshella** | skrypt na serwerze, który przyjmuje polecenia | `POST /upload`, potem `GET` z parametrem polecenia |

**XSS** ma trzy odmiany: *zapisany* w bazie, *odbity* z adresu i działający w *DOM*. Ofiarą XSS jest **przeglądarka innego użytkownika**, a ofiarą SQL injection **baza danych**.

## Ataki na hasła i na MFA

- **Online**: próby na działającej stronie. Wolne i widoczne w logach. Pomaga blokada po kilku próbach.
- **Offline**: sprawca ma plik z hashami i zgaduje u siebie, bez limitu. Pomaga sól i wolna funkcja, np. Argon2.
- **John the Ripper** i **hashcat** odzyskują hasła z hashy, także do zabezpieczonych plików. `john --wordlist=lista.txt hash.txt`
- **Zmęczenie MFA**: dziesiątki powiadomień, aż ofiara kliknie „zatwierdź”.
- **AiTM** (adversary in the middle): fałszywa strona przekazuje dane na żywo do prawdziwej i kradnie **ciasteczko sesji**. Kod SMS wtedy nie pomaga.
- **Passkey / FIDO2**: klucz jest związany z domeną, więc na fałszywej stronie nie zadziała.

## Obrona warstwowa

1. **Aktualizacje** i spis sprzętu. Nie ochronisz tego, o czym nie wiesz.
2. **Najmniejsze uprawnienia** (least privilege): tylko to, co potrzebne do pracy.
3. **Segmentacja** sieci: przejęcie jednego komputera nie otwiera wszystkich.
4. **Kopie zapasowe** 3-2-1, jedna odłączona od sieci, regularnie sprawdzana.
5. **Utwardzanie** (hardening): wyłączenie zbędnych usług, zmiana haseł domyślnych.
6. **Nadzór**: **EDR** nadzoruje zachowanie programów na komputerach pracowników, **SIEM** zbiera logi, a zespół **SOC** to czyta.
7. **DLP** pilnuje wycieku danych. **Honeypot** to przynęta, która wabi sprawcę i pozwala go obserwować. **Sandbox** uruchamia pliki w izolacji.

## Test penetracyjny a skan podatności

- **Skan podatności** (Nessus, OpenVAS): automat sprawdza znane słabości.
- **Test penetracyjny**: człowiek próbuje wejść, jak zrobiłby to sprawca. *Black box* bez wiedzy o systemie, *white box* z pełną wiedzą, *grey box* pośrodku.
- **Red team** atakuje, **blue team** broni, **purple team** łączy obie role.

Bez pisemnej zgody właściciela to przestępstwo, a nie test.

## Reakcja na incydent

Kolejność, o którą często pytają:

1. **Przygotowanie**: plan, kontakty, narzędzia
2. **Wykrycie i analiza**: co się stało i jak szeroko
3. **Ograniczenie** (containment): odetnij zainfekowane komputery od sieci
4. **Usunięcie** (eradication): malware, konta sprawcy, luka
5. **Odtworzenie** (recovery): powrót z czystej kopii
6. **Wnioski** (lessons learned)

> **Najczęstszy błąd:** ponowna instalacja systemu, zanim ktokolwiek zabezpieczy dowody. Najpierw odcięcie od sieci i zrzut pamięci, dopiero potem sprzątanie.
