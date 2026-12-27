# Zarządzanie sieciami teleinformatycznymi

## Diagnoza „nie działa internet” krok po kroku

Idź od dołu modelu OSI w górę. Pierwszy krok, który zawiedzie, wskazuje problem.

| Krok | Komenda | Co sprawdzasz |
|---|---|---|
| 1 | `ip link` | czy interfejs jest UP |
| 2 | `ip addr` | czy jest adres (169.254.x.x = brak DHCP) |
| 3 | `ping 192.168.1.1` | czy odpowiada brama |
| 4 | `ping 1.1.1.1` | czy działa wyjście do internetu |
| 5 | `dig wp.pl` | czy działa DNS |
| 6 | `curl -I https://wp.pl` | czy działa usługa |

Działa krok 4, a nie działa 5? Winny jest **DNS**.

## Komendy: Linux i Windows

| Zadanie | Linux | Windows |
|---|---|---|
| Adres IP | `ip a` | `ipconfig /all` |
| Trasy | `ip r` | `route print` |
| Trasa do celu | `traceroute` | `tracert` |
| Otwarte porty | `ss -tulpn` | `netstat -ano` |
| DNS | `dig`, `nslookup` | `nslookup` |
| Tablica ARP | `ip neigh` | `arp -a` |
| Odnowienie DHCP | `sudo dhclient -r; sudo dhclient` | `ipconfig /release`, `/renew` |
| Czyszczenie DNS | `resolvectl flush-caches` | `ipconfig /flushdns` |

## Stały adres IP

**Tymczasowo w Linuksie** (znika po restarcie):

```bash
sudo ip addr add 192.168.56.10/24 dev enp0s3
sudo ip link set enp0s3 up
sudo ip route add default via 192.168.56.1
```

**Na stałe w Ubuntu (netplan)**, plik w `/etc/netplan/`:

```yaml
network:
  version: 2
  ethernets:
    enp0s3:
      dhcp4: false
      addresses: [192.168.56.10/24]
      routes:
        - to: default
          via: 192.168.56.1
      nameservers:
        addresses: [1.1.1.1]
```

Potem `sudo netplan try`. Komenda sama wycofa zmianę, jeśli stracisz łączność.

## Firewall

Reguły czyta się od góry, a pierwsza pasująca decyduje. Dobra zasada to **deny by default**: wszystko zabronione, wyjątki dopisane.

```bash
sudo ufw default deny incoming
sudo ufw allow 22/tcp
sudo ufw enable
sudo ufw status numbered
```

- **Bezstanowy** firewall patrzy na pojedynczy pakiet. **Stanowy (stateful)** pamięta połączenia.
- **WAF** chroni aplikację WWW. **NGFW** rozpoznaje aplikacje.
- **IDS** wykrywa i alarmuje, **IPS** także blokuje. Przykłady: Snort, Suricata.
- **DMZ**: strefa dla serwerów widocznych z internetu, oddzielona od sieci wewnętrznej.
- **SIEM**: zbiera logi z całej firmy i szuka powiązań (Wazuh, Splunk).
- **Zero Trust**: nikomu nie ufaj z automatu, także w sieci wewnętrznej.

## VLAN i przełączniki

- **VLAN** dzieli jeden fizyczny przełącznik na logiczne sieci. Ruch między VLAN-ami wymaga routera.
- Port **access** należy do jednego VLAN-u. Port **trunk** przenosi wiele, oznaczonych znacznikiem 802.1Q.
- **STP** zapobiega pętlom między przełącznikami.
- **Port mirroring (SPAN)** kopiuje ruch na port, do którego podłączasz Wireshark.

## Skanowanie: Nmap

Skanuj **wyłącznie** własne maszyny albo za pisemną zgodą.

```bash
nmap -sn 192.168.56.0/24      # kto jest w sieci
nmap -sV 192.168.56.10        # otwarte porty i wersje usług
nmap -p 1-1000 192.168.56.10  # wybrany zakres portów
```

Stan portu: **open** (usługa odpowiada), **closed** (odpowiada RST), **filtered** (firewall milczy).

## Wireshark: filtry, które wystarczą

**Wireshark** nagrywa ruch sieciowy i pokazuje, co jest w każdym pakiecie. Otwiera też gotowe nagrania, czyli pliki `.pcap`. Filtr wpisujesz w pasku nad listą pakietów. „Równa się” to w nim dwa znaki: `==`.

| Filtr | Pokazuje |
|---|---|
| `ip.addr == 192.168.56.23` | ruch danego adresu |
| `dns` | zapytania o nazwy |
| `http.request` | żądania HTTP |
| `http.request.method == "POST"` | wysłane formularze |
| `ftp` | logowanie FTP otwartym tekstem |
| `tls.handshake.extensions_server_name` | nazwy serwerów HTTPS (SNI) |
| `tcp.flags.syn == 1 && tcp.flags.ack == 0` | próby połączeń, skanowanie |
| `dhcp` | nazwa komputera, przydział adresu |
| `frame contains "haslo"` | dowolny tekst w pakiecie |

**Trzy kroki, które rozwiązują większość zadań:**
1. *Statistics → Conversations*: kto z kim i ile.
2. Filtr na interesujący protokół.
3. Prawy przycisk na pakiecie → *Follow → TCP Stream*: cała rozmowa jako tekst.

Wersja w terminalu: `tshark -r ruch.pcap -Y 'http.request'`. Nagrywanie: `sudo tcpdump -i enp0s3 -w ruch.pcap`.

## Zdalne zarządzanie

- **SSH** (22): logowanie kluczem jest bezpieczniejsze niż hasłem: `ssh-keygen -t ed25519`, potem `ssh-copy-id uzytkownik@serwer`.
- **RDP** (3389) nigdy wprost do internetu, tylko przez VPN.
- **SNMP**: monitoring urządzeń. Wersje 1 i 2c wysyłają hasło jawnie. Używaj **v3**, która szyfruje dane.
- **NTP**: wspólny czas. Bez niego logi z różnych urządzeń nie układają się w jedną historię.

## NAT i przekierowanie portów

- **SNAT / maskarada**: wiele komputerów wychodzi przez jeden adres publiczny.
- **DNAT (port forwarding)**: ruch z zewnątrz na wybrany port trafia do konkretnego komputera w środku.

W Linuksie ruch filtruje **nftables**, starsze polecenie to `iptables`:

```bash
sudo iptables -L -n -v                                   # pokaż reguły
sudo iptables -A INPUT -p tcp --dport 22 -j ACCEPT       # wpuść SSH
sudo iptables -A INPUT -s 203.0.113.9 -j DROP            # odrzuć po cichu
```

`DROP` milczy, a `REJECT` odsyła odmowę. Łańcuchy: `INPUT` (do tego komputera), `OUTPUT` (z niego), `FORWARD` (przez niego).

## Kto może wejść: AAA i 802.1X

**AAA** to uwierzytelnienie (*kim jesteś*), autoryzacja (*co ci wolno*) i rozliczanie (*co zrobiono*).

- **RADIUS** i **TACACS+** to serwery AAA dla sieci. Port RADIUS to 1812/UDP.
- **802.1X** wpuszcza urządzenie do sieci dopiero po zalogowaniu. W Wi-Fi nazywa się to **WPA2/WPA3-Enterprise**: każdy ma własne konto zamiast wspólnego hasła.
- **NAC** sprawdza też stan komputera, np. aktualizacje.

## Niezawodność i jakość

| Pojęcie | Po co |
|---|---|
| **LACP** (agregacja łączy) | dwa kable działają jak jeden szybszy |
| **VRRP / HSRP** | zapasowy router przejmuje adres bramy |
| **Load balancer** | dzieli ruch między serwery |
| **QoS** | pierwszeństwo dla rozmów przed pobieraniem |
| **UPS** | zasilanie po zaniku prądu |

**RTO** to ile czasu firma może stać, a **RPO** ile danych może stracić. **SLA** to umowa o jakości usługi: 99,9% dostępności pozwala na ok. 8 godzin 46 minut przerwy w roku.

**Kopie zapasowe:** *pełna* (wszystko), *różnicowa* (zmiany od ostatniej pełnej), *przyrostowa* (zmiany od ostatniej dowolnej). Przyrostowa zajmuje najmniej miejsca, ale do odtworzenia potrzeba całego łańcucha.

## Monitoring i konfiguracja

- **Zabbix, Nagios, PRTG**: stan urządzeń i alarmy. **NetFlow**: kto z kim i ile, bez treści. **syslog** (514/UDP): zbieranie logów na jednym serwerze.
- **FCAPS** to pięć obszarów zarządzania siecią: awarie, konfiguracja, rozliczanie, wydajność, bezpieczeństwo.

**Przełącznik Cisco, podstawy:**

```text
enable
configure terminal
interface GigabitEthernet0/1
 switchport mode access
 switchport access vlan 10
end
show vlan brief
show ip interface brief
copy running-config startup-config
```

Bez ostatniego polecenia zmiany znikną po restarcie: `running-config` działa teraz, a `startup-config` wczyta się przy starcie.
