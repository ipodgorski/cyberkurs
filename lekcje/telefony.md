# iOS i Android

## Porównanie

| | Android | iOS |
|---|---|---|
| Producent | Google, telefony wielu firm | Apple, tylko iPhone |
| Jądro | Linux | XNU (Darwin) |
| Aplikacje | APK / AAB, Google Play i inne źródła | IPA, App Store (w UE także inne sklepy) |
| Język | Kotlin, Java | Swift, Objective-C |
| System plików | ext4, F2FS | APFS |
| Pełny dostęp | **root** | **jailbreak** |
| Kopia w chmurze | Google | iCloud |
| Tryb serwisowy | recovery, fastboot, EDL | recovery, DFU |

## Android

- Każda aplikacja działa jako **osobny użytkownik Linuksa** i nie widzi danych innych. To **sandbox**.
- Aplikacje wykonuje środowisko **ART** (dawniej Dalvik).
- `AndroidManifest.xml` w pliku APK zawiera listę uprawnień.
- Dane aplikacji: `/data/data/nazwa.pakietu/`, najczęściej bazy **SQLite**. Dostęp wymaga roota lub narzędzi śledczych.
- Pamięć użytkownika: `/sdcard/`, a zdjęcia w `/sdcard/DCIM/`.

**ADB** (Android Debug Bridge) łączy komputer z telefonem po włączeniu debugowania USB:

```bash
adb devices                     # czy telefon jest widoczny
adb shell pm list packages -3   # aplikacje doinstalowane
adb pull /sdcard/DCIM ./zdjecia # skopiuj pliki
adb logcat                      # logi na żywo
```

**Złośliwe aplikacje** proszą zwykle o **ułatwienia dostępu (Accessibility)**, odczyt SMS i rysowanie nad innymi aplikacjami (**overlay**, czyli fałszywy ekran banku). Instalacja spoza sklepu to **sideloading**.

## iOS

- **Secure Enclave**: osobny układ, który trzyma klucze i dane biometryczne.
- Dane są zaszyfrowane, a klucz zależy od kodu blokady. Po zbyt wielu próbach telefon się blokuje albo kasuje dane.
- **Keychain** przechowuje hasła. **Sandbox** izoluje aplikacje.
- Ustawienia w plikach **plist**, dane w **SQLite** (np. `sms.db`).
- Kopia z komputera (Finder, iTunes, Apple Devices) to częste źródło dowodów. **Zaszyfrowana kopia zawiera więcej** danych, m.in. zapisane hasła.

## Dwa stany telefonu: BFU i AFU

- **BFU (Before First Unlock)**: po włączeniu nikt jeszcze nie wpisał kodu. Prawie wszystko zaszyfrowane.
- **AFU (After First Unlock)**: kod wpisano co najmniej raz. Część kluczy jest w pamięci i można odczytać dużo więcej.

> **Wniosek:** zabezpieczonego, włączonego telefonu **nie wyłączaj** bez decyzji specjalisty. Nowsze wersje iOS i Androida same uruchamiają się ponownie po kilku dniach bez odblokowania i przechodzą w BFU, więc liczy się też czas.

## Zabezpieczenie telefonu krok po kroku

1. Zdjęcie ekranu i stanu urządzenia, zapis godziny.
2. **Odcięcie od sieci**, aby nikt nie skasował danych zdalnie: tryb samolotowy lub torba **Faradaya**.
3. Jeśli jest odblokowany: nie dopuść do wygaszenia i niezwłocznie wezwij specjalistę.
4. Podłącz zasilanie. W torbie Faradaya telefon szuka sieci i szybciej traci baterię.
5. Zapisz IMEI (`*#06#`), model i stan karty SIM.
6. Nie zgaduj kodu.
7. Zabezpiecz też ładowarkę, kopie na komputerze i nośniki.

## Poziomy pozyskania danych

| Poziom | Co daje |
|---|---|
| Ręczny | zdjęcia ekranu |
| Logiczny | dane udostępniane przez system i kopię zapasową |
| System plików | pliki aplikacji i bazy, także część skasowanych wpisów |
| Fizyczny | pełny obraz pamięci. Na nowych telefonach dane i tak są zaszyfrowane |

Narzędzia: Cellebrite UFED, Magnet AXIOM/Graykey, Oxygen Forensic, MSAB XRY. Darmowe do nauki: **ALEAPP** (Android) i **iLEAPP** (iOS).

## Budowa i start systemu

**Android** składa się z warstw: jądro Linux → HAL (sterowniki producenta) → biblioteki i ART → framework → aplikacje. Start: Boot ROM → bootloader → sprawdzenie podpisu (**Verified Boot**) → jądro → `init` → `zygote` (z niego powstaje każda aplikacja).

**iOS**: Boot ROM → iBoot → jądro. Każdy krok sprawdza podpis następnego (**Secure Boot chain**).

**Odblokowanie bootloadera** w Androidzie zwykle **kasuje wszystkie dane**, więc nie jest sposobem na odczyt telefonu.

## Szyfrowanie

- Android od wersji 10 wymaga **szyfrowania plików (FBE)**. Klucze chroni osobny obszar procesora (TEE) lub układ, np. Titan M.
- iOS szyfruje każdy plik osobnym kluczem. Klasy ochrony mówią, kiedy plik jest dostępny: tylko po odblokowaniu, od pierwszego odblokowania albo zawsze.

## Gdzie leżą ślady

| Ślad | Android | iOS |
|---|---|---|
| SMS | `mmssms.db` | `sms.db` |
| Kontakty | `contacts2.db` | `AddressBook.sqlitedb` |
| Połączenia | `calllog.db` | `CallHistory.storedata` |
| WhatsApp | `msgstore.db` | `ChatStorage.sqlite` |
| Sieci Wi-Fi | `WifiConfigStore.xml` | plik plist z listą sieci |
| Użycie aplikacji | `usagestats` | `knowledgeC.db`, Biome |

Nazwy i miejsca zmieniają się z wersją systemu.

**Czasy w bazach:** Android zwykle w **milisekundach** od 1970 r. (13 cyfr), iOS w sekundach lub nanosekundach od **1 stycznia 2001 r.**

```sql
SELECT address, datetime(date/1000, 'unixepoch') AS czas_utc, body FROM sms ORDER BY date;
SELECT datetime(date/1000000000 + 978307200, 'unixepoch') FROM message;   -- iOS
```

Obok bazy leżą pliki `-wal` i `-shm`. W **WAL** są najnowsze, jeszcze nieprzeniesione zmiany, czasem także skasowane wiadomości. Kopiuj wszystkie trzy pliki razem.

## Uprawnienia aplikacji

| Wpis w AndroidManifest.xml | Co może aplikacja |
|---|---|
| `READ_SMS`, `RECEIVE_SMS` | czytać kody z banku |
| `BIND_ACCESSIBILITY_SERVICE` | widzieć ekran i klikać |
| `SYSTEM_ALERT_WINDOW` | rysować nad innymi aplikacjami |
| `REQUEST_INSTALL_PACKAGES` | instalować kolejne aplikacje |
| `NFC` | odczytać kartę zbliżeniową |

Latarka prosząca o SMS i ułatwienia dostępu jest podejrzana, nawet jeśli pochodzi ze sklepu.

**MDM** to zdalne zarządzanie telefonami w firmie. Potrafi wymusić kod, zainstalować aplikację i **zdalnie skasować** telefon.
