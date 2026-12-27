# Windows

## Budowa

- **Jądro NT**, architektura 64-bitowa, system plików **NTFS**.
- **Rejestr**: baza ustawień. **Usługi**: programy w tle. **Active Directory**: centralne zarządzanie kontami w firmie, oparte na **kontrolerze domeny**, LDAP i Kerberosie.
- **GPO**: zasady grupy, czyli ustawienia narzucane wielu komputerom.
- **UAC**: pytanie o zgodę przy operacjach administratora.
- Najwyższe uprawnienia lokalne ma konto **SYSTEM**.

| Katalog | Co zawiera |
|---|---|
| `C:\Windows\System32` | pliki systemowe |
| `C:\Users\NAZWA` | profil użytkownika |
| `C:\Users\NAZWA\AppData` | dane programów (ukryty) |
| `C:\ProgramData` | dane wspólne programów (ukryty) |
| `C:\Windows\System32\winevt\Logs` | dzienniki zdarzeń |
| `C:\Windows\System32\drivers\etc\hosts` | lokalne przypisania nazw do IP |

## Rejestr

| Gałąź | Zawartość |
|---|---|
| **HKLM** (HKEY_LOCAL_MACHINE) | ustawienia komputera |
| **HKCU** (HKEY_CURRENT_USER) | bieżący użytkownik |
| **HKU** | wszyscy załadowani użytkownicy |
| **HKCR** | skojarzenia plików |
| **HKCC** | bieżąca konfiguracja sprzętu |

Na dysku to pliki `SAM` (konta i hashe haseł), `SYSTEM`, `SOFTWARE`, `SECURITY` oraz `NTUSER.DAT` w każdym profilu.

**Autostart**, czyli ulubione miejsce złośliwego oprogramowania: `HKCU\Software\Microsoft\Windows\CurrentVersion\Run`, ta sama ścieżka w HKLM, folder Autostart (`shell:startup`), Harmonogram zadań, usługi.

## Komendy

| Zadanie | cmd | PowerShell |
|---|---|---|
| Lista plików z ukrytymi | `dir /a` | `Get-ChildItem -Force` |
| Zawartość pliku | `type plik.txt` | `Get-Content plik.txt` |
| Szukanie tekstu | `findstr /s /i haslo *.txt` | `Select-String haslo *.txt` |
| Atrybuty | `attrib`, np. `attrib -h plik` | `Get-ItemProperty` |
| Hash | `certutil -hashfile plik SHA256` | `Get-FileHash plik` |
| Procesy | `tasklist` | `Get-Process` |
| Użytkownicy | `net user` | `Get-LocalUser` |
| Uprawnienia | `icacls plik` | `Get-Acl` |
| Wersja systemu | `winver`, `systeminfo` | `Get-ComputerInfo` |
| Naprawa plików systemu | `sfc /scannow` | |

Przystawki z Win+R: `regedit` (rejestr), `eventvwr` (zdarzenia), `services.msc` (usługi), `taskschd.msc` (harmonogram), `diskmgmt.msc` (dyski), `msconfig` (rozruch), `ncpa.cpl` (karty sieciowe).

## Dziennik zdarzeń: numery do zapamiętania

| ID | Znaczenie |
|---|---|
| **4624** | udane logowanie |
| **4625** | nieudane logowanie |
| 4634 / 4647 | wylogowanie |
| 4720 | utworzono konto |
| 4732 | dodano do grupy lokalnej |
| 7045 | zainstalowano usługę |
| **1102** | wyczyszczono dziennik zabezpieczeń |

Typ logowania w 4624: **2** przy klawiaturze, **3** przez sieć, **10** zdalny pulpit.

## Ślady użytkownika (artefakty)

| Artefakt | Mówi o |
|---|---|
| **Prefetch** (`C:\Windows\Prefetch`) | uruchomionych programach i czasie |
| **Pliki LNK**, Jump Lists | ostatnio otwieranych plikach |
| **Shellbags** | odwiedzonych folderach |
| **USBSTOR** (rejestr, SYSTEM) | podłączanych pendrive'ach |
| **`$Recycle.Bin`** | koszu: `$I` to nazwa i data, `$R` to treść |
| **`$MFT`** | wszystkich plikach na NTFS |
| **ADS `Zone.Identifier`** | tym, że plik pobrano z internetu |
| Historia przeglądarki | bazie SQLite w profilu |

**ADS (Alternate Data Stream)** to dodatkowy, niewidoczny strumień pliku na NTFS. Pokaże go `dir /r`.

## Bezpieczeństwo

- **Microsoft Defender** to wbudowany antywirus, a **zapora** filtruje ruch sieciowy.
- **BitLocker** szyfruje cały dysk. Klucz odzyskiwania ma 48 cyfr. W Linuksie robi to LUKS, a w macOS FileVault.
- **TPM** to układ przechowujący klucze. Windows 11 wymaga wersji 2.0.
- **Secure Boot** uruchamia tylko podpisany bootloader.
- Wsparcie Windows 10 zakończyło się 14 października 2025 r.

## Wersje i uprawnienia

- **Home, Pro, Enterprise, Education** na komputery, **Windows Server** na serwery. Dołączenie do domeny i pełny BitLocker wymagają wersji Pro lub wyższej.
- **Grupa robocza**: każdy komputer ma własne konta. **Domena**: konta trzyma kontroler domeny. **Entra ID** (dawniej Azure AD) robi to w chmurze.

**Uprawnienia NTFS:** Pełna kontrola, Modyfikacja, Odczyt i wykonanie, Odczyt, Zapis. Plik **dziedziczy** je po katalogu. Szyfrowanie pojedynczych plików to **EFS**.

## WSL i narzędzia

- **WSL** uruchamia Linuksa w Windows: `wsl --install`. Masz wtedy `grep`, `file` i `strings` bez maszyny wirtualnej.
- **Sysinternals** to darmowe narzędzia Microsoftu:
  - **Autoruns**: wszystko, co startuje z systemem
  - **Process Explorer**: drzewo procesów i ich podpisy
  - **Process Monitor**: pliki, rejestr i procesy na żywo
  - **PsExec**: polecenia na innym komputerze w sieci
  - **Sysmon**: dokładniejszy dziennik zdarzeń
- **Menedżer zadań**: `Ctrl+Shift+Esc`. Karta Szczegóły pokazuje PID, a po dodaniu kolumny także wiersz polecenia.
- **Tryb awaryjny** ładuje tylko podstawowe sterowniki. **Środowisko odzyskiwania** (WinRE) uruchomisz przez Shift + „Uruchom ponownie”.

Zadania z plikami, procesy i kolejne ślady opisuje lekcja [Windows: ślady i PowerShell](#lekcja-slady-windows).
