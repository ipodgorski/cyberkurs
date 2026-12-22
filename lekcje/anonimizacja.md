# Techniki anonimizacji

Pojęcie ma dwa znaczenia. W pytaniach chodzi zwykle o **ukrywanie tożsamości w sieci**, ale warto znać też anonimizację danych.

## Co zdradza użytkownika

Adres IP, ciasteczka, konto, na które jest zalogowany, odcisk przeglądarki (fingerprint), godziny aktywności, styl pisania, metadane plików. Narzędzie ukrywa zwykle tylko jedną z tych rzeczy.

## Ukrywanie adresu IP

| Technika | Jak działa | Kto wie, kim jesteś |
|---|---|---|
| Proxy | Serwer przekazuje ruch wybranej aplikacji. Zwykle nie szyfruje | właściciel proxy |
| VPN | Szyfrowany tunel dla całego systemu | dostawca VPN |
| Tor | Trzy węzły, warstwowe szyfrowanie | żaden pojedynczy węzeł |
| Cudze Wi-Fi | Widać adres właściciela sieci | ślad w routerze, kamery |
| Botnet / residential proxy | Ruch idzie przez zainfekowany komputer ofiary | nikt z logów nie wskaże sprawcy wprost |

**Rodzaje proxy:** *transparent* (ujawnia IP klienta), *anonymous* (ujawnia, że jest proxy), *elite* (nie ujawnia niczego). **SOCKS5** przekazuje dowolny ruch, HTTP proxy tylko WWW.

**Protokoły VPN:** WireGuard, OpenVPN, IPsec/IKEv2. Stary PPTP jest niebezpieczny.

## Jak działa Tor

1. Klient wybiera trzy węzły: **wejściowy (guard)**, **pośredni (middle)** i **wyjściowy (exit)**.
2. Dane szyfruje trzema warstwami, jak cebulę (onion routing).
3. Każdy węzeł zdejmuje jedną warstwę i zna tylko sąsiadów:
   - wejściowy zna IP użytkownika, ale nie cel,
   - wyjściowy zna cel, ale nie użytkownika.
4. Serwer docelowy widzi adres węzła wyjściowego.

Lista węzłów wyjściowych jest **publiczna**, więc można sprawdzić, czy adres z logów był wtedy węzłem Tor.

**Usługi .onion** działają wewnątrz sieci Tor. Nie mają zwykłego DNS ani widocznego IP.

> **Trzy pojęcia:** *surface web* to zasoby w wyszukiwarkach. *Deep web* to wszystko nieindeksowane, np. bank po zalogowaniu. *Dark web* to mała część wymagająca specjalnego programu, np. Tora.

Inne: **I2P** i **Freenet/Hyphanet** (sieci anonimowe), **Tails** (system z pendrive'a, który nie zostawia śladów), **Whonix** (dwie maszyny wirtualne: brama Tor i stacja robocza).

## Dlaczego sprawcy mimo to wpadają

- Jedno logowanie bez VPN wystarczy. Szuka się właśnie takiej chwili.
- **Wyciek DNS lub WebRTC** pokazuje prawdziwe IP mimo VPN.
- Ten sam pseudonim, adres e-mail albo portfel w dwóch miejscach.
- Dostawca „bez logów” jednak je ma.
- **Korelacja czasu**: ktoś łączy się z Torem dokładnie wtedy, gdy konto jest aktywne.
- Płatność za serwer kartą lub z giełdy, która zna klienta (KYC).

Używanie VPN i Tora jest w Polsce legalne. Samo w sobie nie jest dowodem przestępstwa.

## Anonimizacja danych

| Pojęcie | Znaczenie |
|---|---|
| Anonimizacja | Nieodwracalna. Osoby nie da się ustalić, RODO już nie działa |
| Pseudonimizacja | Dane zastąpione kodem, a klucz trzymany osobno. **Nadal dane osobowe** |
| Maskowanie | Ukrycie części: `**** **** **** 1234` |
| Tokenizacja | Losowy token zamiast danych, np. przy płatności kartą |
| Generalizacja | Zamiast „37 lat” zakres „30–39” |
| k-anonimowość | Każdy rekord wygląda tak samo jak co najmniej k − 1 innych |

Sam hash numeru PESEL to **nie** anonimizacja. Można policzyć hashe wszystkich numerów i porównać.
