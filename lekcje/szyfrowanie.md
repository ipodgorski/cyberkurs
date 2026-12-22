# Szyfrowanie, hashe i podpisy

## Trzy operacje, które ludzie mylą

| Operacja | Odwracalna? | Potrzebny klucz? | Po co |
|---|---|---|---|
| **Kodowanie** (Base64, hex, URL) | tak, przez każdego | nie | wygodny zapis |
| **Szyfrowanie** (AES, RSA) | tak, z kluczem | tak | poufność |
| **Hashowanie** (SHA-256) | nie | nie | sprawdzenie, czy coś się zmieniło |

## Szyfrowanie symetryczne i asymetryczne

**Symetryczne:** jeden klucz do zamykania i otwierania. Szybkie. Problem: jak bezpiecznie przekazać klucz.
- **AES** (128/192/256 bitów): dzisiejszy standard. **ChaCha20**: szybki na telefonach.
- **DES** (56 bitów), **3DES**, **RC4**: przestarzałe.

**Asymetryczne:** para kluczy. **Publiczny** możesz dać każdemu, **prywatny** trzymasz tylko u siebie.
- **RSA** (dziś co najmniej 2048 bitów), **ECC** (krzywe eliptyczne, krótsze klucze), **Diffie-Hellman** (uzgadnianie wspólnego klucza).

| Chcę... | Używam |
|---|---|
| wysłać Ani tajną wiadomość | **publicznego klucza Ani** |
| odczytać wiadomość do mnie | **mojego prywatnego** |
| podpisać dokument | **mojego prywatnego** |
| sprawdzić podpis Ani | **publicznego klucza Ani** |

**W praktyce łączy się oba.** TLS (HTTPS) asymetrycznie uzgadnia klucz sesji, a potem szyfruje dane symetrycznie, bo tak jest szybciej.

**Certyfikat X.509** wiąże klucz publiczny z nazwą domeny. Podpisuje go urząd certyfikacji (**CA**). Dzięki temu przeglądarka wie, że rozmawia z właściwą domeną.

## Funkcje skrótu

Hash to „odcisk palca” danych: zawsze tej samej długości, a zmiana jednego bitu zmienia cały wynik.

| Funkcja | Długość | Znaków hex | Ocena |
|---|---|---|---|
| MD5 | 128 bitów | 32 | złamana (kolizje) |
| SHA-1 | 160 bitów | 40 | złamana (kolizje) |
| SHA-256 | 256 bitów | 64 | bezpieczna |
| SHA-512 | 512 bitów | 128 | bezpieczna |

**Kolizja** to dwa różne pliki o tym samym hashu.

```bash
sha256sum plik.zip                  # policz
sha256sum -c plik.zip.sha256        # porównaj z zapisaną sumą
echo -n "tekst" | sha256sum         # -n: bez znaku końca wiersza!
```

> **Pułapka:** `echo "tekst"` dodaje niewidoczny znak nowego wiersza i daje zupełnie inny hash niż `echo -n "tekst"`.

## Hasła

Dobry serwis nie zna haseł użytkowników, bo trzyma tylko hashe. Do haseł używa się **wolnych** funkcji: **bcrypt, scrypt, Argon2**.

**Sól (salt)** to losowy dodatek do każdego hasła. Dwie osoby z tym samym hasłem mają różne hashe, a gotowe **tablice tęczowe** stają się bezużyteczne.

| Atak | Na czym polega |
|---|---|
| Brute force | wszystkie kombinacje |
| Słownikowy | lista popularnych haseł |
| Credential stuffing | hasła z wycieku sprawdzane w innych serwisach |
| Password spraying | jedno popularne hasło na wielu kontach |

**Uwierzytelnianie wieloskładnikowe (MFA)** łączy co najmniej dwa z trzech: coś, co **wiesz** (hasło), co **masz** (telefon, klucz U2F), czym **jesteś** (odcisk palca). Klucz sprzętowy **FIDO2** jako jeden z niewielu opiera się phishingowi, bo sprawdza domenę.

## Trzy filary bezpieczeństwa: CIA

- **Confidentiality** (poufność): czyta tylko uprawniony
- **Integrity** (integralność): nikt niepostrzeżenie nie zmienił
- **Availability** (dostępność): działa, gdy jest potrzebne

Ransomware uderza w dostępność, wyciek w poufność, podmiana numeru konta w integralność.

## Szyfrowanie dysków i komunikatorów

- **BitLocker** (Windows), **LUKS** (Linux), **FileVault** (macOS), **VeraCrypt** (wszystkie, z ukrytym woluminem).
- **End-to-end (E2EE)**: treść widzą tylko rozmówcy. Tak działają Signal i WhatsApp. W Telegramie tylko „tajne czaty”.

> **Na miejscu zdarzenia:** włączony, odblokowany komputer z zaszyfrowanym dyskiem to jedyna szansa na dane. Po wyłączeniu klucz znika z pamięci RAM.

**Steganografia** ukrywa sam fakt istnienia wiadomości, np. tekst w obrazku (`steghide`). **Kryptografia** ukrywa treść, a nie jej istnienie.
