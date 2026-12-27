# Windows: ślady i praca bez Linuksa

Zadanie praktyczne może trafić się na Windows. Wtedy liczy się to samo co w Linuksie, tylko innymi narzędziami.

## Zadanie z plikami krok po kroku

1. **Pokaż wszystko.** Eksplorator → Widok → Pokaż → „Rozszerzenia nazw plików” i „Ukryte elementy”.
2. **Sprawdź, co jest zainstalowane.** Menu Start i `C:\Program Files`. HxD, Notepad++, 7-Zip lub Autopsy podpowiadają, czego dotyczy zadanie.
3. **Sprawdź sygnaturę.** Otwórz plik w HxD i porównaj pierwsze bajty z tabelą z lekcji [Metadane plików](#lekcja-metadane). Bez HxD: `Format-Hex plik | Select-Object -First 1`.
4. **Szukaj tekstu.** W Notepad++ `Ctrl+Shift+F` przeszukuje cały katalog. W PowerShellu: `Get-ChildItem -Recurse | Select-String "haslo"`.
5. **Policz hash.** `Get-FileHash plik.txt` (SHA-256), inny algorytm: `-Algorithm MD5`.
6. **Odkoduj Base64.** `[Text.Encoding]::UTF8.GetString([Convert]::FromBase64String("SGFzbG8="))`
7. **Zmień rozszerzenie kopii** i otwórz właściwym programem.

```powershell
Get-ChildItem -Force -Recurse          # wszystko, także ukryte
Get-Item plik.exe -Stream *            # dodatkowe strumienie (ADS)
Get-Content plik.exe -Stream Zone.Identifier
Get-NetTCPConnection -State Established
Get-LocalUser; Get-LocalGroupMember Administrators
Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4625} -MaxEvents 20
```

Nazwa grupy zależy od języka systemu. W polskim Windows to `Administratorzy`.

## Start systemu

UEFI → `bootmgfw.efi` (menedżer rozruchu) → `winload.efi` → jądro `ntoskrnl.exe` → `smss.exe` → `wininit.exe` i `winlogon.exe` → pulpit.

## Procesy, które mają być

| Proces | Rola | Co powinno być normą |
|---|---|---|
| `System` | jądro | PID 4 |
| `smss.exe` | sesje | jeden na stałe |
| `csrss.exe` | podsystem Windows | rodzica już nie widać |
| `services.exe` | usługi | jeden, dziecko `wininit.exe` |
| `svchost.exe` | kontener usług | wiele, rodzic to `services.exe` |
| `lsass.exe` | logowanie, hasła w pamięci | **dokładnie jeden**, z `System32` |
| `explorer.exe` | pulpit użytkownika | rodzica zwykle już nie widać |

**Sygnały alarmowe:** `svch0st.exe` albo `lsas.exe` (literówka), `svchost.exe` uruchomiony z `C:\Users`, Word uruchamiający PowerShell (zwykle złośliwe makro w dokumencie), dwa procesy `lsass.exe`.

## Więcej artefaktów

| Artefakt | Gdzie | Mówi o |
|---|---|---|
| **UserAssist** | NTUSER.DAT | programach uruchamianych z pulpitu, z liczbą użyć |
| **Amcache.hve** | `C:\Windows\AppCompat\Programs` | programach i ich SHA-1 |
| **ShimCache** | gałąź SYSTEM | plikach wykonywalnych obecnych w systemie |
| **SRUM** | `System32\sru\SRUDB.dat` | zużyciu sieci przez programy, ok. 30 dni |
| **RecentDocs** | NTUSER.DAT | ostatnich dokumentach |
| **hiberfil.sys** | `C:\` | pamięci RAM z chwili hibernacji |
| **pagefile.sys** | `C:\` | stronach odłożonych z RAM |
| **Kopie w tle (VSS)** | wolumin | starszych wersjach plików |
| **Harmonogram** | `System32\Tasks` | zadaniach cyklicznych, pliki XML |
| **Thumbcache** | AppData | miniaturach, także skasowanych zdjęć |

## Czasy w NTFS

Każdy plik ma w tablicy MFT dwa komplety czasów:

- **$STANDARD_INFORMATION**: pokazuje go Eksplorator. Łatwo go zmienić programem.
- **$FILE_NAME**: ustawia go jądro, więc trudniej go podrobić.

Gdy czas utworzenia w `$STANDARD_INFORMATION` jest **wcześniejszy** niż w `$FILE_NAME`, podejrzewaj **timestomping**, czyli celowe cofnięcie daty. Najpierw wyklucz zwykłe rozpakowanie lub kopiowanie.

Windows liczy czas od 1 stycznia **1601** w odcinkach po 100 nanosekund (FILETIME), a Linux w sekundach od 1970 r.

## Logowanie w firmie

- **Kontroler domeny** trzyma konta w pliku `NTDS.dit`.
- **Kerberos** (port 88): użytkownik dostaje bilet **TGT**, a za jego pomocą bilety do usług. Starszy **NTLM** działa na zasadzie wyzwania i odpowiedzi.
- **Pass-the-Hash**: logowanie skradzionym hashem, bez znajomości hasła. **Golden Ticket**: podrobiony TGT, który otwiera całą domenę.
- **SID** to identyfikator konta. Końcówka **500** oznacza wbudowanego administratora, 501 gościa, a 1000 i więcej zwykłe konta.

**Uprawnienia do pliku w sieci:** liczą się jednocześnie uprawnienia **udziału** i **NTFS**, a wygrywa bardziej restrykcyjne. „Odmów” ma pierwszeństwo przed „Zezwól”.

## Kolejne numery zdarzeń

| ID | Znaczenie |
|---|---|
| 4648 | logowanie z podaniem innych danych |
| 4672 | logowanie z uprawnieniami administratora |
| **4688** | utworzono proces |
| **4698** | utworzono zadanie w harmonogramie |
| 4740 | zablokowano konto |
| 4768 / 4769 | Kerberos: bilet TGT / bilet do usługi |
| **4104** | PowerShell: treść wykonanego skryptu |
| 6005 / 6006 | start / zatrzymanie dziennika, czyli włączenie i wyłączenie systemu |

**Sysmon** (darmowe narzędzie Microsoftu) dopisuje więcej: 1 utworzenie procesu z hashem, 3 połączenie sieciowe, 11 utworzenie pliku, 22 zapytanie DNS.
