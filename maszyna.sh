#!/bin/bash
# Przygotowuje maszynę do ćwiczeń na Ubuntu 24.04: programy, pliki do nauki i sprawy.
# Uruchom:   bash maszyna.sh            (instaluje i na końcu sprawdza)
#            bash maszyna.sh sprawdz    (tylko sprawdza, niczego nie zmienia)
# Można uruchomić kilka razy. Rozpakowanych już folderów skrypt nie rusza.
ADRES="${ADRES:-https://ipodgorski.github.io/cyberkurs}"
export DEBIAN_FRONTEND=noninteractive
stop(){ echo; echo "STOP: $*"; exit 1; }

sprawdz(){
  local zle=0
  ok(){ echo "  [OK]   $1"; }
  nie(){ echo "  [BRAK] $1"; zle=$((zle+1)); }
  echo; echo "Programy:"
  local p b
  while read -r nazwa polecenia; do
    b=""; for p in $polecenia; do command -v "$p" >/dev/null || b="$b $p"; done
    [ -z "$b" ] && ok "${nazwa//_/ }" || nie "${nazwa//_/ }:$b"
  done <<K2
metadane_i_podgląd_plików exiftool file strings xxd ghex pdfinfo ffprobe mediainfo mat2
obraz_dysku mmls fls icat autopsy
ruch_sieciowy wireshark tshark whois dig nmap curl traceroute
bazy_danych sqlite3 sqlitebrowser mariadb
archiwa unzip 7z
kontenery,_telefon,_malware docker adb yara
K2
  echo "Pliki do ćwiczeń:"
  [ -d ~/nauka/przyklad9 ] && ok "~/nauka (przykłady krok po kroku)" || nie "~/nauka"
  [ -d ~/lab/zadanie6 ] && ok "~/lab (sprawy 1-6)" || nie "~/lab"
  [ -d ~/lab2/zadanie9 ] && ok "~/lab2 (sprawy 7-9)" || nie "~/lab2"
  if (cd ~/lab/zadanie2 2>/dev/null && sha256sum --status -c ./*.sha256); then ok "obraz dysku nieuszkodzony"; else nie "obraz dysku ma inną sumę kontrolną"; fi
  [ "$(stat -c %U ~/lab/zadanie1/Pulpit/.schowek/.sejf/root.txt 2>/dev/null)" = root ] && ok "uprawnienia w sprawie 1" || nie "uprawnienia w sprawie 1"
  echo "Strony w maszynie:"
  curl -fsS -o /dev/null http://localhost/forum/ 2>/dev/null && ok "http://localhost/forum/" || nie "http://localhost/forum/"
  curl -fsS -o /dev/null http://localhost/phpmyadmin/ 2>/dev/null && ok "http://localhost/phpmyadmin/" || nie "http://localhost/phpmyadmin/"
  echo
  if [ $zle = 0 ]; then echo "Wszystko gotowe. Wyłącz maszynę i zrób migawkę."; else echo "Braki: $zle. Sprawdź internet i uruchom jeszcze raz: bash maszyna.sh"; return 1; fi
}

[ "$1" = sprawdz ] && { sprawdz; exit; }
[ "$(id -u)" = 0 ] && stop "uruchom bez sudo: bash maszyna.sh"
. /etc/os-release
[ "$ID" = ubuntu ] || stop "ten skrypt jest dla Ubuntu, a tu działa $PRETTY_NAME."
[ "$VERSION_ID" = 24.04 ] || echo "Uwaga: kurs sprawdzono na Ubuntu 24.04, a tu jest $VERSION_ID. Próbuję mimo to."
[ "$(df --output=avail -k ~ | tail -1)" -gt 6000000 ] || stop "za mało miejsca na dysku maszyny. Potrzeba co najmniej 6 GB."
cd ~ || exit 1

echo "Podaj hasło do maszyny. Podczas wpisywania nic się nie pokazuje, to normalne."
sudo -v || stop "bez hasła administratora nie zainstaluję programów."
while sleep 50; do sudo -n true 2>/dev/null; kill -0 $$ 2>/dev/null || exit; done & odswiez=$!
trap 'kill $odswiez 2>/dev/null' EXIT

echo "[1/5] Aktualizuję system (najdłuższy krok, zwykle 5-15 minut)..."
# Świeże Ubuntu samo pobiera aktualizacje, więc czekamy, aż zwolni instalator.
APT="sudo DEBIAN_FRONTEND=noninteractive apt-get -y -qq -o DPkg::Lock::Timeout=900"
$APT update >/dev/null || stop "nie działa pobieranie listy programów. Sprawdź internet w maszynie."
$APT upgrade >/dev/null || stop "aktualizacja się nie udała. Uruchom skrypt jeszcze raz."

echo "[2/5] Instaluję programy do ćwiczeń..."
dodatki=""; [ "$(systemd-detect-virt 2>/dev/null)" = vmware ] && dodatki="open-vm-tools-desktop"
$APT install $dodatki wget unzip curl sqlite3 sqlitebrowser binutils file poppler-utils ffmpeg mediainfo mat2 \
  traceroute adb yara docker.io python3 >/dev/null || stop "instalacja programów się nie udała. Uruchom skrypt jeszcze raz."
sudo usermod -aG docker "$USER" # polecenia docker bez sudo, działa po ponownym uruchomieniu

echo "[3/5] Pobieram pliki do ćwiczeń..."
for p in nauka lab lab2; do
  [ -d "$p" ] && { echo "      folder ~/$p już jest, zostawiam"; continue; }
  wget -q -O "$p.zip" "$ADRES/$p.zip" && unzip -q "$p.zip" || { rm -rf "$p"; stop "nie udało się pobrać $p.zip. Sprawdź internet w maszynie."; }
done

echo "[4/5] Ustawiam sprawy, bazę danych i serwis..."
(cd lab && bash setup.sh) >/tmp/lab.log 2>&1 || { tail -5 /tmp/lab.log; stop "ustawianie spraw się nie udało. Uruchom skrypt jeszcze raz."; }

echo "[5/5] Sprawdzam..."
sprawdz
wynik=$?
[ -n "$dodatki" ] && echo "Uruchom maszynę ponownie, żeby zadziałało wspólne kopiowanie i dopasowanie ekranu."
exit $wynik
