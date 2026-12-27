# Wirtualizacja i kontenery

## O co chodzi

**Wirtualizacja** pozwala uruchomić na jednym komputerze kilka niezależnych systemów. Każdy myśli, że ma własny procesor, pamięć i dysk.

- **Host**: prawdziwy komputer
- **Guest (gość)**: system w środku
- **Hypervisor**: program, który przydziela zasoby

| | Typ 1 (bare metal) | Typ 2 (hosted) |
|---|---|---|
| Gdzie działa | wprost na sprzęcie | jako program w systemie |
| Przykłady | VMware ESXi, Hyper-V, Proxmox/KVM, Xen | VirtualBox, VMware Workstation, Parallels |
| Zastosowanie | serwerownie | nauka, testy |

Procesor musi mieć włączone rozszerzenia **Intel VT-x** lub **AMD-V**. Ustawia się je w UEFI/BIOS.

## Snapshot, klon, kopia

- **Snapshot (migawka)**: zapis stanu maszyny. Można do niego wrócić jednym kliknięciem. **Nie jest kopią zapasową**, bo zależy od pliku bazowego.
- **Klon**: osobna, pełna kopia maszyny.
- **Thin provisioning**: plik dysku rośnie w miarę zapisu. **Thick**: od razu zajmuje całość.

Pliki dysków: **VMDK** (VMware), **VDI** (VirtualBox), **VHD/VHDX** (Hyper-V), **QCOW2** (QEMU/KVM). **OVA/OVF** to pakiet do przenoszenia. Plik `.vmem` lub `.vmsn` może zawierać **pamięć RAM** maszyny, co jest cenne dla śledczego.

## Tryby sieci

| Tryb | Internet | Widoczna w sieci lokalnej | Zastosowanie |
|---|---|---|---|
| **NAT** | tak | nie | zwykła praca |
| **Bridged (mostek)** | tak | tak, ma własny adres | serwer |
| **Host-only** | nie | tylko z hosta | laboratorium |
| **Internal** | nie | tylko maszyny między sobą | analiza malware |

> **Do analizy złośliwego pliku:** sieć internal lub odłączona, wyłączony wspólny schowek i foldery, świeży snapshot przed uruchomieniem. **VM escape** to ucieczka z gościa do hosta. Rzadka, ale możliwa.

## Kontenery

Kontener nie ma własnego jądra. Korzysta z **jądra hosta**, a izoluje tylko procesy i pliki.

| | Maszyna wirtualna | Kontener |
|---|---|---|
| Jądro | własne | wspólne z hostem |
| Rozmiar | gigabajty | megabajty |
| Start | dziesiątki sekund | ułamek sekundy |
| Izolacja | silniejsza | słabsza |

**Docker w pigułce:**
- **Obraz (image)**: przepis z plikami, tylko do odczytu. **Kontener**: działający egzemplarz obrazu.
- **Dockerfile**: instrukcja budowy obrazu. **Docker Hub**: publiczny magazyn obrazów.
- **Wolumen (volume)**: miejsce na dane, które przetrwają usunięcie kontenera. Bez wolumenu dane przepadają razem z nim.
- **docker compose**: kilka kontenerów opisanych w jednym pliku. **Kubernetes**: zarządzanie tysiącami.

```bash
docker run -d -p 8080:80 nginx   # port 8080 hosta → 80 kontenera
docker ps -a                     # lista, także zatrzymanych
docker exec -it NAZWA bash       # wejście do środka
docker logs NAZWA
```

## Chmura

| Model | Co dostajesz | Przykład |
|---|---|---|
| **IaaS** | maszyny i sieć | AWS EC2 |
| **PaaS** | platformę dla aplikacji | Google App Engine |
| **SaaS** | gotowy program | Gmail, Microsoft 365 |

## Zainstaluj laboratorium (45–60 minut)

1. Pobierz **VirtualBox** z virtualbox.org. Na Macu z procesorem Apple Silicon użyj **UTM** i obrazu Ubuntu dla ARM64.
2. Pobierz obraz **Ubuntu 24.04 LTS Desktop** (.iso) z ubuntu.com.
3. Nowa maszyna: 4 GB RAM (lepiej 8), 2 procesory, dysk 30 GB, sieć **NAT**.
4. Podłącz ISO, uruchom i zainstaluj system z domyślnymi ustawieniami.
5. Po instalacji: `sudo apt update && sudo apt upgrade -y`.
6. Zrób snapshot o nazwie „czysty system”.
7. Przejdź do zakładki **Praktyka** i wgraj pakiet ćwiczeń.

## Rodzaje wirtualizacji

| Rodzaj | Na czym polega |
|---|---|
| **Pełna** | gość nie wie, że działa na maszynie wirtualnej |
| **Parawirtualizacja** | gość ma specjalne sterowniki i współpracuje z hypervisorem (Xen, virtio) |
| **Wspomagana sprzętowo** | trudne operacje wykonuje procesor (VT-x, AMD-V) |
| **Emulacja** | udawanie **innego** procesora. Wolna, np. QEMU: ARM na x86 |
| **Na poziomie systemu** | kontenery ze wspólnym jądrem |

Wirtualizować można też **pulpity (VDI)**, **sieć** (vSwitch, SDN), **pamięć masową** (SAN, vSAN) i **aplikacje**.

- **Live migration**: przeniesienie działającej maszyny na inny serwer bez przerwy.
- **HA (wysoka dostępność)**: po awarii serwera maszyny ruszają na innym.
- **Overcommitment**: przydzielenie maszynom razem więcej zasobów, niż ma serwer.
- **Zagnieżdżona wirtualizacja**: maszyna w maszynie. **Passthrough**: gość dostaje fizyczne urządzenie, np. kartę graficzną.
- **Dodatki gościa** (Guest Additions, VMware Tools): wspólny schowek, foldery, rozdzielczość.

## Co izoluje kontener

**Namespaces** decydują, co proces **widzi** (własne PID-y, sieć, pliki). **cgroups** decydują, ile może **zużyć** (procesor, pamięć). Opcja `--privileged` wyłącza większość ochrony i ułatwia **ucieczkę z kontenera**.

```bash
docker images                         # obrazy na dysku
docker inspect NAZWA                  # konfiguracja, adres IP, wolumeny
docker cp NAZWA:/var/www ./kopia      # skopiuj pliki z kontenera
docker diff NAZWA                     # co zmieniono względem obrazu
docker commit NAZWA dowod:1           # zapisz stan kontenera jako obraz
```

## Ślady maszyn wirtualnych

- Pliki `.vbox`, `.vdi`, `.vmdk`, `.vmem`, `.nvram` na dysku hosta. Cały komputer sprawcy może być **jednym plikiem**.
- Snapshot pokazuje stan z konkretnego dnia. Porównaj go ze stanem obecnym.
- Działającą maszynę można **wstrzymać** (*suspend*). Zawartość RAM zapisze się wtedy do pliku.
- Malware rozpoznaje maszynę wirtualną po adresie MAC (`08:00:27` to VirtualBox, `00:50:56` i `00:0c:29` to VMware), nazwach urządzeń i małej liczbie procesorów. Wtedy udaje, że nic nie robi.
