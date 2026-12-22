# Adres IPv4 i maska podsieci

To temat, w którym można mieć pewne punkty, bo wszystko da się policzyć.

## Z czego składa się adres

Adres IPv4 ma **32 bity**, zapisane jako cztery liczby 0–255, np. `192.168.10.77`. Część bitów to numer **sieci**, reszta to numer **hosta**, czyli urządzenia. Granicę wyznacza **maska**.

`/26` oznacza, że 26 pierwszych bitów to sieć. Zostaje 32 − 26 = 6 bitów na hosty.

| Prefiks | Maska | Wszystkich adresów | Dla urządzeń |
|---|---|---|---|
| /8 | 255.0.0.0 | 16 777 216 | 16 777 214 |
| /16 | 255.255.0.0 | 65 536 | 65 534 |
| /24 | 255.255.255.0 | 256 | 254 |
| /25 | 255.255.255.128 | 128 | 126 |
| /26 | 255.255.255.192 | 64 | 62 |
| /27 | 255.255.255.224 | 32 | 30 |
| /28 | 255.255.255.240 | 16 | 14 |
| /29 | 255.255.255.248 | 8 | 6 |
| /30 | 255.255.255.252 | 4 | 2 |

Wzór: **2 do potęgi (32 − prefiks), minus 2**. Odejmujemy adres sieci (pierwszy) i adres rozgłoszeniowy, czyli broadcast (ostatni).

## Liczenie krok po kroku

**Zadanie:** adres `192.168.10.77/26`. Podaj adres sieci, broadcast i zakres hostów.

1. Maska /26 to `255.255.255.192`.
2. **Skok** to 256 − 192 = **64**. Podsieci zaczynają się co 64: 0, 64, 128, 192.
3. 77 leży między 64 a 128, więc **adres sieci to 192.168.10.64**.
4. Następna sieć zaczyna się od 128, więc **broadcast to 192.168.10.127**.
5. Hosty: od **.65 do .126**, razem 62.

**Zadanie z trzecim oktetem:** `172.16.45.10/20`.

1. Maska /20 to `255.255.240.0`. Skok w trzecim oktecie to 256 − 240 = **16**.
2. Wielokrotności: 0, 16, 32, 48. Liczba 45 leży między 32 a 48.
3. Sieć: `172.16.32.0`, broadcast: `172.16.47.255`, hostów: 2¹² − 2 = 4094.

**Zadanie odwrotne:** potrzebujesz podsieci na 50 komputerów. Najmniejsza potęga dwójki, która daje co najmniej 52 adresy, to 64, czyli 6 bitów hosta. Prefiks: 32 − 6 = **/26**.

**Podział sieci:** ile podsieci /27 mieści się w /24? 2 do potęgi (27 − 24) = **8**.

> Ćwicz to w zakładce **Trener podsieci**. Po dziesięciu zadaniach dziennie przez tydzień policzysz to w pamięci.

## Adresy specjalne

| Zakres | Znaczenie |
|---|---|
| 10.0.0.0/8 | prywatne |
| 172.16.0.0/12 (172.16–172.31) | prywatne |
| 192.168.0.0/16 | prywatne |
| 100.64.0.0/10 | CGNAT u operatora |
| 127.0.0.0/8 | pętla zwrotna (ten komputer, localhost) |
| 169.254.0.0/16 | APIPA: komputer nie dostał adresu z DHCP |
| 224.0.0.0/4 | multicast |
| 255.255.255.255 | broadcast w sieci lokalnej |

Adres prywatny w logach nie wskaże sprawcy w internecie. Taki sam `192.168.0.10` mają miliony domów.

## Klasy adresów (historyczne, ale bywają w testach)

- **A**: pierwszy oktet 1–126, maska /8
- **B**: 128–191, maska /16
- **C**: 192–223, maska /24
- **D**: 224–239, multicast. **E**: 240–255, zarezerwowane.

Dziś używa się **CIDR**, czyli dowolnej długości maski.

## Adres MAC

48 bitów w zapisie szesnastkowym, np. `08:00:27:5a:1c:e4`. Pierwsze trzy bajty (**OUI**) wskazują producenta karty. MAC działa tylko w sieci lokalnej, więc serwer w internecie go nie widzi. Telefony często podają losowy MAC w każdej sieci Wi-Fi.

## Podsieci różnej wielkości (VLSM)

Masz `192.168.1.0/24` i trzy działy: 100, 50 i 20 komputerów. Zacznij **od największego**:

| Dział | Potrzeba | Prefiks | Podsieć | Hosty |
|---|---|---|---|---|
| A | 100 | /25 | 192.168.1.0 | .1–.126 |
| B | 50 | /26 | 192.168.1.128 | .129–.190 |
| C | 20 | /27 | 192.168.1.192 | .193–.222 |

Zostaje wolne od `.224`. Na tym polega oszczędne dzielenie adresów.

**Łączenie sieci (supernetting)** działa odwrotnie: `192.168.0.0/24` i `192.168.1.0/24` razem to `192.168.0.0/23`.

## Szybkie sprawdzenie: czy to ta sama sieć?

`192.168.2.112/29` ma skok 8, więc podsieć to `.112`, a broadcast `.119`. Dla urządzeń zostaje 6 adresów: od .113 do .118.

Czy `192.168.2.117` i `192.168.2.121` są w jednej podsieci /29? Nie. Pierwszy leży w `.112`, drugi w `.120`, więc rozmawiają przez router.

**Maska odwrotna (wildcard)** w listach dostępu Cisco to 255.255.255.255 minus maska. Dla /24 jest to `0.0.0.255`.
