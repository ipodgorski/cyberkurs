# Wyłudzenia, socjotechnika i złośliwe oprogramowanie

## Na czym polega socjotechnika

Sprawca nie łamie zabezpieczeń, tylko człowieka. Naciska te same dźwignie:

- **autorytet:** „dzwonię z banku”, „tu prokurator”
- **pośpiech:** „ma pan 10 minut”
- **strach:** „ktoś właśnie bierze kredyt”
- **chciwość:** „zysk 300% w miesiąc”
- **wzajemność i sympatia:** wielotygodniowa rozmowa „na poważnie”
- **izolacja:** „proszę nikomu nie mówić, to tajna akcja”

## Słownik metod

| Metoda | Na czym polega |
|---|---|
| **Phishing** | masowa wiadomość podszywająca się pod kogoś zaufanego |
| **Spear phishing** | wiadomość przygotowana pod konkretną osobę |
| **Whaling** | cel: prezes, dyrektor |
| **Smishing** | przez SMS („dopłata 1,99 zł do paczki”) |
| **Vishing** | przez telefon („pracownik banku”) |
| **Quishing** | przez kod QR |
| **Pharming** | podmiana DNS lub pliku hosts. Dobry adres, zła strona |
| **BEC** | przejęta lub podrobiona poczta firmowa: „zmienił się numer konta” |
| **Pretexting** | zmyślona historia, która ma uzasadnić prośbę |
| **Baiting** | przynęta, np. podrzucony pendrive |
| **Tailgating** | wejście za kimś przez drzwi na kartę |
| **Romance scam, pig butchering** | budowanie relacji, potem „inwestycja” |

**Popularne w Polsce:** fałszywy konsultant banku z prośbą o instalację zdalnego pulpitu (AnyDesk), kupujący z OLX wysyłający link „do odbioru pieniędzy”, reklamy inwestycyjne z deepfake'iem znanej osoby, prośba o kod BLIK z przejętego konta znajomego, fałszywe bramki płatności.

## Jak zbadać podejrzany e-mail

1. **From** to tylko napis, można wpisać cokolwiek.
2. **Return-Path** i **Reply-To**: czy domena jest ta sama?
3. **Received**: czytaj **od dołu do góry**. Najniższy wpis jest najbliżej nadawcy i często zawiera jego IP. Wiarygodne są wpisy dodane przez serwery, którym ufasz. Niższe nadawca mógł dopisać sam.
4. **Authentication-Results:**
   - **SPF**: czy ten serwer ma prawo wysyłać pocztę domeny,
   - **DKIM**: czy podpis wiadomości się zgadza,
   - **DMARC**: co zrobić, gdy powyższe nie pasują do domeny z From.
5. **Link**: porównaj tekst z prawdziwym celem (`href`).
6. **Załącznik**: policz hash i sprawdź typ. **Nie otwieraj.**

Temat typu `=?UTF-8?B?RG9w...?=` to zakodowany nagłówek. `B` oznacza Base64, `Q` quoted-printable.

```bash
grep -iE '^(from|reply-to|return-path|received|subject)' mail.eml
echo 'RG9wxYJhdGE=' | base64 -d
base64 -di blok.txt > zalacznik.bin       # -i pomija znaki końca wiersza z Windowsa
```

## Złośliwe oprogramowanie

| Rodzaj | Cecha rozpoznawcza |
|---|---|
| **Wirus** | dokleja się do plików, wymaga uruchomienia |
| **Robak (worm)** | rozprzestrzenia się sam przez sieć |
| **Trojan** | udaje pożyteczny program |
| **RAT** | zdalne sterowanie komputerem |
| **Ransomware** | szyfruje i żąda okupu |
| **Infostealer** | kradnie hasła, ciasteczka, portfele |
| **Keylogger** | zapisuje klawisze |
| **Rootkit** | ukrywa się głęboko w systemie |
| **Botnet** | sieć przejętych komputerów sterowana z **C2** (command and control) |
| **Cryptominer** | kopie kryptowaluty na cudzym sprzęcie |
| **Fileless** | działa w pamięci, np. przez PowerShell |

**Szyfrowanie danych przez ransomware krok po kroku:** wejście (phishing, RDP ze słabym hasłem, niezałatana usługa) → zdobycie uprawnień → rozpoznanie sieci → **kradzież danych** → usunięcie kopii → szyfrowanie → żądanie okupu. **Double extortion** oznacza groźbę publikacji skradzionych danych.

Pliki szyfruje się szybkim kluczem symetrycznym (AES, ChaCha20), a ten klucz kluczem publicznym sprawcy. Bez klucza prywatnego odszyfrowanie jest zwykle niemożliwe. Warto sprawdzić **nomoreransom.org**, gdzie są darmowe dekryptory.

## Inne ataki

- **DoS / DDoS**: zalanie usługi ruchem z jednego / wielu miejsc.
- **MITM**: podsłuch pośrodku.
- **SQL injection**: wstrzyknięcie polecenia do bazy przez formularz.
- **XSS**: wstrzyknięcie skryptu na stronę oglądaną przez innych.
- **CSRF**: przeglądarka ofiary wysyła żądanie bez jej wiedzy.
- **Zero-day**: luka, na którą nie ma jeszcze poprawki.
- **Supply chain**: atak przez dostawcę oprogramowania.

## Analiza podejrzanego pliku: bezpieczne minimum

- **Statyczna** (bez uruchamiania): hash, `file`, `strings`, metadane, podgląd kodu.
- **Dynamiczna** (z uruchomieniem): tylko w odizolowanej maszynie wirtualnej ze snapshotem, bez dostępu do sieci.
- **IOC** (indicators of compromise): hashe, domeny, adresy IP, nazwy plików. Po nich szuka się infekcji na innych komputerach.
- Uwaga: plik wysłany do VirusTotal widzą inni. Materiałów ze sprawy tam się nie wrzuca, wystarczy sprawdzić hash.

## Gdzie zgłaszać

- **incydent.cert.pl**: fałszywe strony i incydenty (CERT Polska / CSIRT NASK)
- **SMS na numer 8080**: przekaż podejrzany SMS
- Trzy zespoły krajowe: **CSIRT NASK** (obywatele, firmy, samorządy), **CSIRT GOV** (ABW: administracja rządowa), **CSIRT MON** (wojsko)
- Pieniądze zniknęły? Najpierw telefon do banku, potem Policja.
