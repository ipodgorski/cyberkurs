# IPv6, LAN, WAN i routing

## IPv6

Adresów IPv4 jest ok. 4,3 miliarda i zabrakło ich lata temu. IPv6 ma **128 bitów**, zapisanych jako 8 grup po 4 cyfry szesnastkowe:

`2001:0db8:0000:0000:0000:ff00:0042:8329`

**Skracanie w dwóch krokach:**
1. Usuń zera wiodące w każdej grupie: `2001:db8:0:0:0:ff00:42:8329`
2. **Jeden raz** zastąp najdłuższy ciąg grup zerowych znakiem `::`, czyli `2001:db8::ff00:42:8329`

Dwa razy `::` w jednym adresie to błąd, bo nie wiadomo, ile zer gdzie wstawić.

| Zakres | Znaczenie |
|---|---|
| 2000::/3 | globalne, publiczne |
| fc00::/7 (w praktyce fd…) | unikalne lokalne, odpowiednik prywatnych |
| fe80::/10 | link-local, ma go każdy interfejs |
| ::1 | ten komputer (localhost) |
| ff00::/8 | multicast |
| 2001:db8::/32 | do dokumentacji i przykładów |

- Rodzaje transmisji: **unicast** (do jednego), **multicast** (do grupy), **anycast** (do najbliższego z wielu), **broadcast** (do wszystkich). W IPv6 **nie ma broadcastu**, zastępuje go multicast.
- Zamiast ARP działa **NDP** (część ICMPv6).
- Adres można dostać przez **SLAAC** (urządzenie samo go tworzy z prefiksu routera) albo DHCPv6.
- Typowa sieć lokalna ma prefiks **/64**.
- **Dual stack** to IPv4 i IPv6 działające równolegle.

## Rodzaje sieci

| Skrót | Zasięg |
|---|---|
| PAN | wokół osoby (Bluetooth) |
| LAN / WLAN | dom, biuro / to samo bezprzewodowo |
| MAN | miasto |
| WAN | kraj, świat. Największym WAN-em jest internet |
| VLAN | logiczny podział jednego przełącznika na kilka sieci (802.1Q) |
| VPN | szyfrowany tunel przez obcą sieć |

**Topologie:** gwiazda (dziś standard), magistrala, pierścień, siatka (mesh).

## Urządzenia

- **Hub** (warstwa 1): powtarza sygnał na wszystkie porty. Dziś zabytek.
- **Switch** (warstwa 2): wysyła ramkę tylko tam, gdzie jest dany MAC.
- **Router** (warstwa 3): łączy różne sieci i wybiera trasę po adresie IP.
- **Access point**: most między Wi-Fi a kablem.
- **Firewall**: przepuszcza lub blokuje ruch według reguł.

Domowe pudełko od operatora to router, switch, access point i firewall w jednym.

## Jak działa routing

Komputer sprawdza, czy adres docelowy jest w jego sieci (porównuje z maską).

- **Tak:** pyta przez ARP o MAC odbiorcy i wysyła bezpośrednio.
- **Nie:** wysyła pakiet do **bramy domyślnej** (default gateway).

Router patrzy w tablicę routingu i wybiera **najdokładniejsze dopasowanie**, czyli najdłuższy prefiks. Trasa `0.0.0.0/0` to trasa domyślna: „wszystko inne tędy”.

Przykład tablicy:

| Cel | Przez |
|---|---|
| 10.0.0.0/8 | router A |
| 10.5.0.0/16 | router B |
| 0.0.0.0/0 | operator |

Pakiet do `10.5.3.1` pasuje do wszystkich trzech wierszy. Wygrywa `/16`, czyli router B.

**Protokoły routingu:**
- **RIP**: liczy skoki, maksymalnie 15.
- **OSPF**: zna mapę sieci i liczy koszt łączy. Używany wewnątrz organizacji.
- **EIGRP**: rozwiązanie Cisco.
- **BGP**: łączy wielkie sieci (**AS**, systemy autonomiczne) w internet.

**TTL** (w IPv6: Hop Limit) zmniejsza się o 1 na każdym routerze. Przy zerze pakiet jest kasowany, dzięki czemu nie krąży bez końca. Na tej zasadzie działa `traceroute`.

```bash
ip addr                 # adresy interfejsów (Windows: ipconfig /all)
ip route                # tablica routingu (Windows: route print)
```

## IPv4 i IPv6 razem

- **Dual stack**: oba protokoły naraz.
- **Tunelowanie**: pakiet IPv6 w środku pakietu IPv4 (6in4, 6to4, Teredo).
- **NAT64 z DNS64**: urządzenie z samym IPv6 łączy się z serwerem IPv4. Częste w sieciach komórkowych.
- **EUI-64**: część hosta powstaje z adresu MAC, z `ff:fe` w środku i odwróconym siódmym bitem. Taki adres zdradza kartę sieciową, dlatego systemy używają dziś **losowych adresów tymczasowych**.

## Kable, standardy i łącza WAN

| Kabel | Prędkość i zasięg |
|---|---|
| Skrętka kat. 5e | 1 Gb/s do 100 m |
| Skrętka kat. 6 / 6A | 10 Gb/s do 55 m / 100 m |
| Światłowód wielomodowy | setki metrów, budynki |
| Światłowód jednomodowy | dziesiątki kilometrów |

- Jeden odcinek skrętki ma najwyżej **100 m**. Dalej potrzebny jest przełącznik albo światłowód.
- **PoE** (Power over Ethernet) zasila kamery i access pointy kablem sieciowym.
- Skrętka UTP jest nieekranowana, STP i FTP mają ekran. Wtyk to **RJ-45**.
- **CSMA/CD** wykrywało kolizje w starym Ethernecie. **CSMA/CA** unika ich w Wi-Fi.

**Łącza WAN:** dzierżawiona linia, **MPLS** (operator kieruje ruch po etykietach), **SD-WAN** (programowe sterowanie kilkoma łączami), VPN przez internet, łącze komórkowe lub satelitarne.

## Metryka i odległość administracyjna

Gdy dwa protokoły podają trasę do tej samej sieci, router Cisco wybiera tę o **mniejszej odległości administracyjnej**: trasa podłączona bezpośrednio 0, statyczna 1, EIGRP 90, OSPF 110, RIP 120. Dopiero wewnątrz jednego protokołu porównuje **metrykę**, np. liczbę skoków lub koszt.

**Trasę statyczną** wpisuje administrator, **dynamiczną** ustalają routery między sobą.
