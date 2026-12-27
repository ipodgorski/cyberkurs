# Linux: uprawnienia, użytkownicy i analiza systemu

## Odczytaj uprawnienia

```text
-rwxr-x--- 1 anna biuro 512 maj 11 18:20 skrypt.sh
```

Pierwszy znak to typ: `-` plik, `d` katalog, `l` dowiązanie. Potem trzy trójki:

| Trójka | Dla kogo | Tutaj |
|---|---|---|
| `rwx` | właściciel (**u**) | anna: czyta, zapisuje, uruchamia |
| `r-x` | grupa (**g**) | biuro: czyta i uruchamia |
| `---` | pozostali (**o**) | nic |

**Zamiana na cyfry:** r = 4, w = 2, x = 1. Dodaj w każdej trójce: `rwx` = 7, `r-x` = 5, `---` = 0, czyli **750**.

| Zapis | Znaczenie |
|---|---|
| 644 | zwykły plik: właściciel pisze, reszta czyta |
| 600 | prywatny, np. klucz SSH: właściciel czyta i zapisuje, inni nic |
| 755 | program lub katalog |
| 700 | tylko właściciel |
| 777 | wszyscy wszystko, zły pomysł |

Dla **katalogu** `r` pozwala wypisać nazwy, `w` tworzyć i usuwać pliki, a `x` wejść do środka.

## Zmień uprawnienia

```bash
chmod 640 plik            # cyframi
chmod u+x skrypt.sh       # dodaj właścicielowi uruchamianie
chmod o-rwx plik          # zabierz pozostałym wszystko
chmod -R 750 katalog      # razem z zawartością
sudo chown anna:biuro plik # zmień właściciela i grupę
./skrypt.sh               # uruchom program z bieżącego katalogu
```

„Permission denied” przy odczycie? Zobacz `ls -l`. Gdy plik należy do **root**, użyj `sudo cat plik`. Gdy należy do ciebie, wystarczy `chmod u+r plik`.

**Bity specjalne:**
- **SUID** (4xxx, `rws`): program działa z prawami właściciela. Przykład: `/usr/bin/passwd`.
- **SGID** (2xxx): działa z prawami grupy.
- **Sticky bit** (1xxx, `t`): w `/tmp` każdy usuwa tylko swoje pliki.

Szukanie programów SUID: `find / -perm -4000 2>/dev/null`.

## Użytkownicy

- **root** ma UID 0 i może wszystko. `sudo` wykonuje jedną komendę jako root.
- `/etc/passwd`: lista kont. Pola oddziela dwukropek: `nazwa:x:UID:GID:opis:katalog:powłoka`.
- `/etc/shadow`: hashe haseł, czyta tylko root. Początek `$6$` to SHA-512, `$y$` to yescrypt.
- `/etc/group`: grupy. Zwykli użytkownicy w Ubuntu mają UID od 1000.

```bash
whoami; id                      # kim jestem i w jakich grupach
who; last                       # kto jest i kto się logował
sudo useradd -m -s /bin/bash jan
sudo passwd jan
sudo usermod -aG sudo jan       # dodaj do grupy (nie zapomnij o -a)
awk -F: '$3>=1000{print $1}' /etc/passwd   # zwykłe konta
```

## System i procesy

```bash
uname -r                 # wersja jądra
cat /etc/os-release      # dystrybucja
hostname; uptime; date
df -h; lsblk             # miejsce na dyskach; lista dysków
free -h                  # pamięć
ps aux | grep nginx      # procesy
kill 1234                # poproś proces o zakończenie (kill -9: wymuś)
systemctl status ssh     # stan usługi (start, stop, enable)
sudo apt install nazwa   # instalacja w Debianie/Ubuntu (Fedora: dnf, Arch: pacman)
```

## Logi

| Plik | Co zawiera |
|---|---|
| `/var/log/auth.log` | logowania, sudo |
| `/var/log/syslog` | ogólne |
| `/var/log/apache2/access.log` | wejścia na stronę |
| `~/.bash_history` | komendy użytkownika |
| `journalctl -u ssh` | dziennik systemd dla usługi |

**Atak na SSH w `auth.log`:**

```bash
grep "Failed password" auth.log | wc -l
grep "Failed password" auth.log | grep -oE 'from [0-9.]+' | sort | uniq -c | sort -rn
grep "Accepted" auth.log      # czy ktoś w końcu wszedł
```

Setki „Failed” z jednego adresu, a potem „Accepted” z tego samego, to udane zgadnięcie hasła.

## Zadania cykliczne (cron)

`crontab -l` pokazuje wpisy, a systemowe są w `/etc/crontab` i `/etc/cron.d/`.

```text
*/15 * * * * /usr/bin/python3 /var/tmp/.x.py
```

Kolejno: **minuta, godzina, dzień miesiąca, miesiąc, dzień tygodnia**. Ten wpis działa co 15 minut. Dni tygodnia liczy się od niedzieli, która ma 0, więc 1 to poniedziałek, a 5 to piątek. `30 22 * * 5` działa w każdy piątek o 22:30. Ukryty plik w `/var/tmp` powinien wzbudzić czujność.

## Archiwa i hasła do nich

```bash
unzip plik.zip               # zapyta o hasło
7z x plik.zip                # obsługuje też szyfrowanie AES i pliki .7z
tar -xzf plik.tar.gz         # rozpakuj (-c utwórz, -t wypisz)
echo 'SGFzbG8=' | base64 -d  # odkoduj Base64
```

Hasło bywa ukryte w innym pliku. Kolejność szukania: `ls -la` → `grep -rai "haslo\|pass" .` → `strings` na PDF i obrazach → metadane przez `exiftool`.

## Start systemu

UEFI → **GRUB** (wybór jądra) → **jądro** i `initramfs` → **systemd** (PID 1) → usługi → logowanie.

```bash
systemctl list-units --type=service --state=running   # co działa
systemctl list-timers                                 # zadania cykliczne systemd
sudo systemctl disable --now nazwa                    # zatrzymaj i nie uruchamiaj po restarcie
journalctl -b -p err                                  # błędy od ostatniego startu
dmesg | tail                                          # komunikaty jądra, np. po wpięciu pendrive'a
```

**Tryby (targets):** `multi-user.target` (bez grafiki), `graphical.target`, `rescue.target` (naprawczy).

## Dyski i montowanie

```bash
lsblk -f                              # dyski, partycje, systemy plików
sudo mount -o ro /dev/sdb1 /mnt       # podłącz tylko do odczytu
sudo umount /mnt                      # odłącz
du -sh katalog                        # ile zajmuje katalog
```

`/etc/fstab` mówi, co montować przy starcie. Zwykły Linux na pulpicie **sam montuje pendrive'y z zapisem**, dlatego dowodu nie wpina się bez blokera zapisu.

## Domyślne uprawnienia i listy ACL

- **umask** odejmuje prawa od nowych plików. Przy `022` plik dostaje 644, a katalog 755. Przy `077` tylko właściciel.
- **ACL** daje prawa konkretnej osobie poza trójką u, g, o: `setfacl -m u:ola:r plik`, podgląd `getfacl plik`. Plik z ACL ma w `ls -l` znak `+`.
- `chattr +i plik` blokuje zmianę i usunięcie nawet dla roota. Podgląd: `lsattr`.

## SSH i kopiowanie przez sieć

```bash
ssh jan@192.168.56.10                 # zaloguj się
scp raport.pdf jan@192.168.56.10:~/   # skopiuj plik
rsync -av katalog/ jan@192.168.56.10:kopia/   # tylko różnice
```

`~/.ssh/authorized_keys` zawiera klucze, które mogą wejść bez hasła. **Obcy wpis w tym pliku to klasyczne tylne wejście.** Ustawienia serwera są w `/etc/ssh/sshd_config`, np. `PermitRootLogin no`.

## Czy system był przejęty: szybki przegląd

1. `last`, `lastb`: kto się logował i kto próbował
2. `ss -tunap`: połączenia i programy, które je otworzyły
3. `ps auxf`: drzewo procesów, szczególnie z `/tmp` i `/dev/shm`
4. `crontab -l` dla każdego konta, `systemctl list-timers`
5. konta z UID 0: `awk -F: '$3==0' /etc/passwd`. Każde takie konto ma pełne prawa roota, bez względu na nazwę
6. pliki zmienione w ostatniej dobie: `find / -mtime -1 -type f 2>/dev/null`
