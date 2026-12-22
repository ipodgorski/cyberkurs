# Rodzaje telekomunikacji

## Podstawowy podział

**Telekomunikacja** to przesyłanie informacji na odległość: przewodem, światłowodem lub falą radiową.

- **Przewodowa:** skrętka miedziana, kabel koncentryczny, światłowód (jednomodowy na długie dystanse, wielomodowy na krótkie).
- **Bezprzewodowa:** radiowa, komórkowa, satelitarna, Wi-Fi, Bluetooth, NFC.
- **Simplex** (jeden kierunek, np. radio FM), **half-duplex** (na zmianę, np. krótkofalówka), **full-duplex** (jednocześnie, np. telefon).

**Komutacja łączy:** na czas rozmowy zestawia się stałe połączenie (dawna telefonia). **Komutacja pakietów:** dane dzielone są na pakiety i każdy może iść inną drogą (internet, VoIP).

## Telefonia stacjonarna i VoIP

- **PSTN**: klasyczna sieć telefoniczna. **ISDN**: jej cyfrowa wersja.
- **VoIP**: rozmowa jako dane. **SIP** (port 5060, z TLS 5061) zestawia połączenie, a **RTP** przenosi głos.
- **Spoofing numeru (CLI spoofing)**: przez bramkę VoIP sprawca ustawia dowolny numer nadawcy, np. infolinii banku. Wyświetlony numer **nie jest dowodem**, kto dzwonił. Prawdziwą trasę połączenia pokazują dane operatorów.

## Generacje sieci komórkowych

| Generacja | Technologia | Co wniosła |
|---|---|---|
| 1G | analogowa (w Polsce NMT, Centertel) | głos |
| 2G | GSM, GPRS, EDGE | SMS, szyfrowanie, wolne dane |
| 3G | UMTS, HSPA | internet mobilny |
| 4G | LTE | szybkie dane, głos jako VoLTE |
| 5G | NR | małe opóźnienia, masa urządzeń, pasmo 3,6 GHz |

Sieci 3G są w Polsce wyłączane, a 2G działa nadal jako zapas dla rozmów i prostych urządzeń.

## Numery, które musisz odróżniać

| Skrót | Co identyfikuje | Gdzie jest | Budowa |
|---|---|---|---|
| **IMEI** | telefon (urządzenie) | w telefonie, kod `*#06#` | 15 cyfr |
| **IMSI** | abonenta w sieci | na karcie SIM | do 15 cyfr, w Polsce zaczyna się od 260 |
| **ICCID** | kartę SIM | nadruk na karcie | 19–20 cyfr, zaczyna się od 89 |
| **MSISDN** | numer telefonu | u operatora | np. 48 5xx xxx xxx |

> **Skojarzenie:** IM**E**I to **E**quipment (sprzęt), IM**S**I to **S**ubscriber (abonent). Po zmianie karty SIM w tym samym telefonie IMEI zostaje, a IMSI się zmienia.

Telefon z dwiema kartami ma dwa numery IMEI. **eSIM** to karta wbudowana, z profilem pobieranym zdalnie.

## Budowa sieci i dane u operatora

- **BTS / eNodeB / gNodeB**: stacja bazowa (2G / 4G / 5G). Obsługuje **komórki**.
- **HLR / HSS**: baza abonentów. **MSC**: centrala.
- **CDR / billing**: kto, z kim, kiedy, jak długo i przez którą stację. Treści rozmowy tam nie ma.
- **Cell ID** pokazuje, z którą stacją łączył się telefon. Zasięg w mieście to setki metrów, na wsi kilometry. To przybliżenie, a nie adres.
- **Triangulacja** używa kilku stacji i zawęża obszar.

W Polsce operatorzy przechowują dane telekomunikacyjne przez **12 miesięcy**. Karty prepaid wymagają rejestracji od 2016 r., ale przestępcy używają kart zarejestrowanych na podstawione osoby („słupy”).

## Ataki

- **SIM swap**: sprawca wyłudza duplikat karty i przejmuje kody SMS. Objaw: telefon ofiary nagle traci zasięg.
- **Fałszywa stacja bazowa (IMSI catcher, SMS blaster)**: urządzenie udaje sieć i zbiera IMSI lub wysyła SMS-y z podrobionym nadpisem.
- **Luki SS7**: stary protokół między operatorami. Pozwalał przechwytywać SMS-y.
- **SIM box**: urządzenie z dziesiątkami kart do masowego dzwonienia i SMS-ów.

## Łączność krótkiego zasięgu

| Technologia | Zasięg | Uwagi |
|---|---|---|
| Wi-Fi (802.11) | do ok. 100 m | 2,4 / 5 / 6 GHz. Zabezpieczenia: WEP (złamane), WPA (słabe), **WPA2** (AES), **WPA3** (najlepsze) |
| Bluetooth | ok. 10 m | parowanie urządzeń |
| NFC | ok. 4 cm | płatności, e-dowód |
| RFID | cm do kilku m | karty dostępu, magazyny |
| Zigbee, LoRa | dom / kilometry | czujniki, IoT |

Standardy Wi-Fi: 802.11n = Wi-Fi 4, ac = Wi-Fi 5, ax = Wi-Fi 6, be = Wi-Fi 7.

**Evil twin** to fałszywy punkt dostępu o tej samej nazwie co prawdziwy.
