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
| 600 | prywatny, np. klucz SSH |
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

Kolejno: **minuta, godzina, dzień miesiąca, miesiąc, dzień tygodnia**. Ten wpis działa co 15 minut. Ukryty plik w `/var/tmp` powinien wzbudzić czujność.

## Archiwa i hasła do nich

```bash
unzip plik.zip               # zapyta o hasło
7z x plik.zip                # obsługuje też szyfrowanie AES i pliki .7z
tar -xzf plik.tar.gz         # rozpakuj (-c utwórz, -t wypisz)
echo 'SGFzbG8=' | base64 -d  # odkoduj Base64
```

Hasło bywa ukryte w innym pliku. Kolejność szukania: `ls -la` → `grep -rai "haslo\|pass" .` → `strings` na PDF i obrazach → metadane przez `exiftool`.
