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
- **Wolumen (volume)**: miejsce na dane, które przetrwają usunięcie kontenera.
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
