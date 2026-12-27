# Sztuczna inteligencja, chmura i internet rzeczy

Tych nazw nie znajdziesz na większości list tematów, ale pytania o nie pojawiają się coraz częściej.

## AI: co zawiera się w czym

**Sztuczna inteligencja** ⊃ **uczenie maszynowe** ⊃ **uczenie głębokie** ⊃ duże modele językowe.

| Zadanie | Pytanie | Przykład |
|---|---|---|
| **Klasyfikacja** | do której grupy? | spam czy nie spam |
| **Regresja** | ile? | przewidywana kwota straty |
| **Klasteryzacja** | co do siebie pasuje? | grupy podobnych kont, bez etykiet |
| **Wykrywanie anomalii** | co odstaje? | przelew o trzeciej w nocy |

Dane dzieli się na zbiór **uczący**, **walidacyjny** (dobór ustawień) i **testowy** (ocena na końcu). Dane testowe w zbiorze uczącym dają fałszywie dobry wynik.

## Jak ocenić model

System zgłosił 100 przelewów jako oszustwa. Naprawdę oszustwem było 80 z nich, a 40 innych oszustw przeoczył.

- **Precyzja (precision)**: ile alarmów było słusznych. 80 / 100 = **80%**
- **Czułość (recall)**: ile oszustw wykryto. 80 / (80 + 40) = **67%**
- **Fałszywie dodatni (false positive)**: alarm bez powodu, tutaj 20.
- **Fałszywie ujemny (false negative)**: przeoczenie, tutaj 40.

Sama **dokładność (accuracy)** myli przy rzadkich zdarzeniach. Gdy oszustwem jest 1 przelew na 1000, model mówiący zawsze „uczciwy” ma 99,9% dokładności i jest bezużyteczny.

## Rodzaje sieci i modeli

| Nazwa | Do czego |
|---|---|
| **CNN** (splotowa) | obrazy |
| **RNN / LSTM** | dane w kolejności, np. dźwięk |
| **Transformer** | tekst. Mechanizm uwagi (*attention*). Na nim opierają się duże modele językowe |
| **GAN** | generator tworzy, dyskryminator ocenia |
| **Model dyfuzyjny** | tworzenie obrazów z szumu |

**Słownik LLM:** *token* (kawałek tekstu), *okno kontekstu* (ile model widzi naraz), *temperatura* (jak różnorodne są odpowiedzi), *embedding* (tekst zapisany jako liczby), *RAG* (model dostaje dokumenty do odpowiedzi), *fine-tuning* (douczanie na własnych danych), *agent* (model, który sam używa narzędzi).

## AI po obu stronach

**Sprawcy:** phishing bez błędów językowych, klonowanie głosu z kilku sekund nagrania, deepfake na wideorozmowie, masowe tworzenie fałszywych sklepów.

**Ataki na sam model:** *prompt injection* (polecenie ukryte w treści), *data poisoning* (zatrute dane uczące), *adversarial example* (niewidoczna zmiana obrazu myli model), *jailbreak* (obejście zabezpieczeń).

**Śledczy:** tłumaczenie, streszczanie, wyszukiwanie obrazów, łączenie spraw. Wynik AI to **wskazówka do sprawdzenia, a nie dowód**. Materiałów ze sprawy nie wkleja się do publicznych narzędzi.

**AI Act** dzieli systemy według ryzyka: *niedopuszczalne* (zakazane, np. punktacja społeczna), *wysokie* (surowe wymagania), *ograniczone* (trzeba ujawnić, że to AI), *minimalne*.

## Chmura

Pięć cech chmury według NIST: samoobsługa na żądanie, dostęp przez sieć, wspólna pula zasobów, szybkie skalowanie, płatność za zużycie.

- **Publiczna** (AWS, Azure, Google Cloud), **prywatna** (dla jednej organizacji), **hybrydowa** (obie naraz).
- **Współdzielona odpowiedzialność:** dostawca chroni serwerownię i sprzęt, a klient **zawsze** odpowiada za swoje dane, konta i ustawienia.

| Kto odpowiada za… | IaaS | PaaS | SaaS |
|---|---|---|---|
| dane i konta | klient | klient | klient |
| system operacyjny | klient | dostawca | dostawca |
| sprzęt | dostawca | dostawca | dostawca |

Najczęstsze wpadki to otwarty magazyn plików (*bucket*), klucz API wrzucony do publicznego repozytorium i konto administratora bez MFA.

**Dowody z chmury:** nie ma dysku do zabrania. Liczą się logi (kto, skąd, kiedy), migawki maszyn i żądanie do dostawcy. Serwer może stać w innym kraju, a dane znikają po skasowaniu konta, więc zabezpieczenie zleca się od razu.

## Internet rzeczy (IoT)

- Urządzenia: kamery, rejestratory, routery, czujniki, zegarki, samochody, inteligentne głośniki.
- Protokoły: **MQTT** (port 1883, z TLS 8883), **CoAP**, Zigbee, Z-Wave, Bluetooth LE, LoRaWAN.
- Słabości: hasło fabryczne, brak aktualizacji, zbędne usługi wystawione do internetu.
- Botnet **Mirai** (2016) logował się do kamer i routerów hasłami domyślnymi, a potem wykonywał wielkie ataki DDoS.

**IoT jako świadek:** zegarek zna tętno i trasę, router listę urządzeń, samochód położenie, a dzwonek do drzwi nagranie.

**OT / ICS / SCADA** to sterowanie przemysłem: wodociągi, prąd, fabryki. **PLC** to sterownik maszyny, a **Modbus** (port 502) stary protokół bez uwierzytelniania. Najgłośniejszy atak to **Stuxnet** (2010). W OT najważniejsza jest **dostępność** i bezpieczeństwo ludzi, dlatego nie skanuje się takich sieci bez uzgodnienia.
