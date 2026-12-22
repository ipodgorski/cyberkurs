# Od zgłoszenia do raportu

Najlepsza analiza nic nie da, jeśli nikt jej nie zrozumie albo nie da się jej powtórzyć. Ta lekcja składa poprzednie w jeden sposób pracy.

## Rozmowa ze zgłaszającym

Człowiek jest zdenerwowany i wstydzi się, że dał się oszukać. Zacznij spokojnie, nie oceniaj, pytaj po kolei:

1. Co się stało i **kiedy dokładnie**? Godzina z potwierdzenia, a nie z pamięci.
2. Jak zaczął się kontakt: SMS, telefon, portal, reklama?
3. Jaki był **pełny** adres strony, numer, nazwa konta?
4. Co ofiara podała lub zainstalowała? Hasło, kod, dane karty, zdalny pulpit?
5. Ile pieniędzy, na jakie konto lub portfel?
6. Co zrobiła potem? Czy coś skasowała?

Poproś, żeby niczego nie usuwać. Zrzut ekranu jest dobry, ale oryginalna wiadomość z nagłówkami jest lepsza.

> **Najpierw zatrzymaj stratę:** telefon do banku, zmiana haseł z **innego** urządzenia, wylogowanie wszystkich sesji, odłączenie zainfekowanego komputera od sieci.

## Kto ma jakie dane

| U kogo | Co można uzyskać | Jak szybko znika |
|---|---|---|
| Bank | rachunek odbiorcy, logowania, nagranie | pieniądze w minuty |
| Portal, sklep | konto, adresy IP, czat | dni lub tygodnie |
| Rejestrator domeny | dane abonenta, płatność | do wygaśnięcia domeny |
| Hosting | logi serwera, kopia strony | często 7–30 dni |
| Operator | abonent adresu IP lub numeru, stacje bazowe | w Polsce 12 miesięcy |
| Giełda kryptowalut | dane klienta, wypłaty | środki w minuty |
| Kamery | wizerunek przy bankomacie | często 7–30 dni |

Czasy w tabeli są orientacyjne. Zasada jest stała: **zacznij od tego, co zniknie najszybciej.**

## Dobre pytanie o dane

Zły wniosek: „Proszę o dane użytkownika Jan1990”.

Dobry wniosek zawiera:

- **dokładny identyfikator**: adres konta (URL) lub numer, a nie sama nazwa,
- **zakres czasu ze strefą**: od 11.05.2026 18:00:00 do 11.05.2026 19:00:00, UTC+2,
- przy adresie IP także **port źródłowy**,
- jakich danych potrzebujesz: dane rejestracyjne, logowania, płatności,
- podstawę prawną i termin.

Pomyłka strefy o jedną lub dwie godziny wskaże **niewłaściwego człowieka**.

## Oś czasu

Zbierz zdarzenia z różnych źródeł w jednej tabeli i sprowadź je do jednej strefy:

| Czas UTC | Źródło | Zdarzenie |
|---|---|---|
| 16:20:14 | DNS | komputer pyta o bank-logowanie.example |
| 16:20:39 | ruch sieciowy | wysłanie hasła |
| 16:24:02 | bank | logowanie z adresu 203.0.113.9 |
| 16:25:47 | bank | przelew 4800 zł |

Luka lub odwrócona kolejność oznacza zwykle źle ustawiony zegar. Zapisz różnicę między zegarem urządzenia a czasem wzorcowym.

## Opis dowodu

Zapisz tyle, żeby nikt nie pomylił go z innym:

- rodzaj, marka, model, **numer seryjny**, przy telefonie IMEI,
- stan: włączony, ekran zablokowany, uszkodzenia,
- gdzie leżał i do czego był podłączony,
- numer plomby lub opakowania, data, godzina, kto przekazał i kto przyjął,
- hash kopii, nazwa i wersja programu.

## Budowa raportu

1. **Cel**: na jakie pytania odpowiadam.
2. **Materiał**: co dostałem, z hashami.
3. **Przebieg**: narzędzia z wersjami, kolejne kroki.
4. **Ustalenia**: fakty z podaniem miejsca (plik, ścieżka, wiersz logu).
5. **Wnioski**: co z tego wynika i z jaką pewnością.
6. **Ograniczenia**: czego nie dało się sprawdzić.
7. **Załączniki**: lista plików, oś czasu, słowniczek.

**Fakt a wniosek:**

| Zapis | Ocena |
|---|---|
| „Jan Kowalski wysłał wiadomość”. | Źle. Wiadomo tylko, z jakiego konta wyszła. |
| „Wiadomość wysłano z konta jan.k o 18:20:14 UTC+2”. | Fakt. |
| „Plik usunął użytkownik, bo miał coś do ukrycia”. | Źle. Domysł o motywie. |
| „Plik oznaczono jako usunięty. Nie ustalono, kto to zrobił”. | Fakt i granica wiedzy. |

Pisz krótko, w czasie przeszłym, bez żargonu. Skrót rozwiń przy pierwszym użyciu.

## Błędy, które psują sprawę

- praca na oryginale zamiast na kopii
- brak zapisanej strefy czasowej
- otwarcie strony sprawcy ze służbowego łącza
- „wydaje mi się” zamiast sprawdzenia w drugim źródle
- szukanie tylko tego, co potwierdza pierwszą teorię (**efekt potwierdzenia**)
- hasła i dane ze sprawy w prywatnym komunikatorze

## Człowiek po drugiej stronie ekranu

Praca z cyberprzestępczością to także rozmowy z ludźmi, którzy stracili oszczędności, i kontakt z drastycznymi treściami. Rób przerwy, zmieniaj zadania, mów o trudnych materiałach przełożonym lub psychologowi. Prośba o wsparcie to część profesjonalizmu.
