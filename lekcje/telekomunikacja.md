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

> **Skojarzenie:** IM**E**I to **E**quipment (sprzęt), IM**S**I to **S**ubscriber (abonent). Po zmianie karty SIM w tym samym telefonie IMEI zostaje, a IMSI się zmienia. Po przełożeniu tej samej karty do innego telefonu jest odwrotnie: sieć widzi nowy IMEI, a IMSI, ICCID i numer zostają.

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

## Jak internet dociera do domu

| Technologia | Medium |
|---|---|
| **ADSL / VDSL** | miedziana linia telefoniczna |
| **DOCSIS** | kabel telewizyjny |
| **FTTH / GPON** | światłowód do mieszkania |
| **FWA** | sieć komórkowa 4G/5G jako łącze stacjonarne |
| **Satelita** | geostacjonarna (ok. 36 000 km, duże opóźnienie) lub niska orbita, np. Starlink (ok. 550 km) |

**Ostatnia mila** to odcinek od operatora do klienta.

## Fale, pasma i modulacja

- **Częstotliwość** podaje się w hercach. Niższa sięga dalej i lepiej przechodzi przez ściany, wyższa przenosi więcej danych na krótszym odcinku.
- **Modulacja** zapisuje dane na fali: AM (amplituda), FM (częstotliwość), PSK (faza), QAM (amplituda i faza).
- **Zwielokrotnienie** pozwala wielu osobom korzystać z jednego medium: **FDMA** (różne częstotliwości), **TDMA** (różne chwile, GSM), **CDMA** (różne kody, 3G), **OFDMA** (wiele wąskich podnośnych, LTE, 5G, Wi-Fi 6).
- **Analogowy** sygnał zmienia się płynnie, **cyfrowy** ma skończoną liczbę wartości. Zamienia je przetwornik A/C i C/A.

## Nawigacja satelitarna

**GNSS** to nazwa ogólna. Systemy: **GPS** (USA), **Galileo** (UE), GLONASS (Rosja), BeiDou (Chiny). Odbiornik potrzebuje co najmniej **czterech** satelitów, żeby podać położenie w trzech wymiarach i czas. Telefon tylko **odbiera** sygnał, nic do satelity nie wysyła.

**A-GPS** przyspiesza ustalenie pozycji danymi z sieci. **Spoofing GPS** podaje fałszywy sygnał, a **jamming** go zagłusza.

## Łączność służb i inne pojęcia

- **TETRA**: cyfrowy system radiowy dla służb. Ma tryb bezpośredni bez stacji bazowej.
- **Trunking**: wspólna pula kanałów przydzielana na czas rozmowy.
- **VoLTE** to rozmowa w sieci 4G, a **VoWiFi** przez Wi-Fi. Połączenie przez Wi-Fi nie zawsze zostawia lokalizację stacji bazowej.
- **RCS**: następca SMS, działa przez internet.
- **Roaming**: korzystanie z obcej sieci. **MVNO**: operator bez własnych stacji, np. korzystający z sieci większego.
- **Handover**: przełączenie rozmowy między stacjami bez jej zerwania.

## Czytaj billing

| Data i godzina | Typ | A | B | Czas | IMEI | Stacja |
|---|---|---|---|---|---|---|
| 11.05 18:02 | połączenie | 48500100200 | 48600300400 | 312 s | …4417 | BTS 2210 |
| 11.05 18:09 | SMS | 48500100200 | 48600300400 | – | …4417 | BTS 2210 |
| 12.05 07:40 | dane | 48500100200 | – | – | …9083 | BTS 0871 |

Wnioski: 12 maja ta sama karta pracuje w **innym telefonie** (inny IMEI) i w innym miejscu. Następny krok to pytanie o wszystkie karty używane w obu aparatach.
