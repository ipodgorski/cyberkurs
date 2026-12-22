# Kryptowaluty: jak to działa

## Blockchain w pięciu zdaniach

1. **Blockchain** to publiczna księga transakcji, której kopie ma wiele komputerów (**węzłów**).
2. Transakcje są zbierane w **bloki**.
3. Każdy blok zawiera **hash poprzedniego**, więc zmiana starego wpisu zepsułaby wszystkie następne.
4. O tym, kto dopisze blok, decyduje **mechanizm konsensusu**.
5. Zatwierdzonej transakcji nie da się cofnąć i nie ma infolinii.

## Proof of Work i Proof of Stake

| | Proof of Work | Proof of Stake |
|---|---|---|
| Kto tworzy blok | górnik, który pierwszy trafi odpowiedni hash | wylosowany walidator, który zablokował środki |
| Koszt | prąd i sprzęt | zamrożony kapitał |
| Przykład | Bitcoin (SHA-256), Litecoin, Monero | Ethereum od września 2022 r. |

**Atak 51%**: kto ma większość mocy, może cofać własne świeże transakcje i wydać środki dwa razy (**double spending**). Nie może zabrać cudzych monet.

## Bitcoin w liczbach

- Start: styczeń **2009**, autor o pseudonimie **Satoshi Nakamoto**
- Limit: **21 milionów** BTC
- Nowy blok średnio co **10 minut**
- **1 BTC = 100 000 000 satoshi**
- **Halving**: nagroda spada o połowę co 210 000 bloków (ok. 4 lata). Od [kwietnia 2024 r. wynosi 3,125 BTC](https://www.theblock.co/post/289875/bitcoin-ushers-in-fourth-halving), następny wypadnie około 2028 r.
- Model **UTXO**: portfel wydaje całe „banknoty” i odbiera resztę na nowy adres. Ethereum ma model kont.

## Klucze i portfele

- **Klucz prywatny** pozwala wydać środki. **Kto ma klucz, ten ma pieniądze.**
- **Klucz publiczny** powstaje z prywatnego, a **adres** z publicznego. W drugą stronę się nie da.
- **Seed phrase**: 12 lub 24 słowa (standard **BIP-39**), z których można odtworzyć cały portfel.

| Portfel | Opis |
|---|---|
| Hot wallet | podłączony do internetu (aplikacja, wtyczka MetaMask) |
| Cold wallet | offline: sprzętowy (Ledger, Trezor), kartka |
| Custodial | klucze trzyma giełda |
| Non-custodial | klucze trzyma użytkownik |

> **Podczas przeszukania:** kartka z 12 lub 24 angielskimi słowami, małe urządzenie podobne do pendrive'a, metalowa płytka z wybitymi słowami. To może być cały majątek. Samo zabranie telefonu nie wystarczy, bo wspólnik z kopią słów przeleje środki z innego miejsca.

**Jak wygląda adres:**
- Bitcoin: zaczyna się od `1`, `3` lub `bc1`
- Ethereum i sieci zgodne: `0x` i 40 znaków hex
- Tron: `T…` (popularny dla USDT)
- Monero: `4…` lub `8…`, 95 znaków

## Rodzaje kryptoaktywów

- **Altcoin**: wszystko poza Bitcoinem.
- **Stablecoin**: kurs przypięty do waluty (USDT, USDC). Ulubiony środek oszustów.
- **Token**: działa na cudzym blockchainie, np. ERC-20 na Ethereum.
- **NFT**: token niepowtarzalny.
- **Smart contract**: program w blockchainie, wykonuje się automatycznie.
- **Privacy coin**: ukrywa nadawcę, odbiorcę i kwotę. Najważniejszy to **Monero** (ring signatures, stealth addresses, RingCT).
- **DeFi / DEX**: usługi finansowe i giełdy bez pośrednika. **CEX**: giełda scentralizowana.

## Czy Bitcoin jest anonimowy?

Nie. Jest **pseudonimowy**. Każda transakcja jest publiczna na zawsze, nie widać tylko nazwiska. Gdy raz połączysz adres z osobą, widzisz całą jej historię.

**Śledzenie krok po kroku:**
1. Adres z ogłoszenia lub żądania okupu wpisz do eksploratora (mempool.space, Etherscan).
2. Sprawdź, dokąd poszły środki.
3. **Klasteryzacja**: adresy użyte razem jako wejścia jednej transakcji zwykle należą do jednej osoby.
4. Szukaj wejścia na giełdę. Giełda zna klienta dzięki **KYC**.
5. Skieruj do giełdy zapytanie i wniosek o zabezpieczenie środków.

**Jak sprawcy zacierają ślad:** **mikser/tumbler** (mieszanie środków wielu osób), **CoinJoin**, **chain hopping** (przeskok między blockchainami przez mosty), zamiana na Monero, peel chain (odcinanie drobnych kwot), słupy z kontem na giełdzie.

## Prawo (stan: grudzień 2026)

- **MiCA**, rozporządzenie UE 2023/1114, reguluje emitentów i dostawców usług kryptoaktywów (**CASP**). Okres przejściowy skończył się najpóźniej 1 lipca 2026 r.
- Polska ustawa wykonawcza [była trzykrotnie wetowana](https://krypto-inwestycje.pl/ustawa-o-kryptoaktywach-w-polsce-stan-prac/) i według tego opracowania jesienią 2026 r. nadal nie obowiązywała. Przed testem sprawdź, czy coś się zmieniło.
- **Travel rule**: dostawcy przekazują dane nadawcy i odbiorcy razem z transferem.
- **AML/KYC**: przeciwdziałanie praniu pieniędzy i obowiązek poznania klienta. W Polsce informacje zbiera **GIIF**.
- Kryptowaluta **nie jest** w Polsce prawnym środkiem płatniczym.
