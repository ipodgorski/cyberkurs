# Bazy danych i SQL

## Pojęcia

- **Baza relacyjna**: dane w tabelach. **Wiersz (rekord)** to jeden wpis, **kolumna** to cecha.
- **Klucz główny (primary key)**: unikalny numer wiersza.
- **Klucz obcy (foreign key)**: wskazuje wiersz w innej tabeli.
- **Indeks**: przyspiesza wyszukiwanie, spowalnia zapis.
- **DBMS**: program zarządzający bazą, np. MySQL/MariaDB, PostgreSQL, SQL Server, Oracle, **SQLite** (cała baza w jednym pliku, używana w telefonach i przeglądarkach).
- **NoSQL**: bez sztywnych tabel, np. MongoDB (dokumenty), Redis (klucz–wartość), Neo4j (grafy).

**Relacje:** 1:1, 1:N (jeden klient, wiele zamówień), N:M (uczniowie i kursy, potrzebna tabela pośrednia).

**Normalizacja** usuwa powtórzenia: 1NF (jedna wartość w komórce), 2NF (wszystko zależy od całego klucza), 3NF (kolumny nie zależą od siebie nawzajem).

**ACID**, czyli cechy transakcji: **A**tomicity (wszystko albo nic), **C**onsistency, **I**solation, **D**urability. `COMMIT` zatwierdza, `ROLLBACK` cofa.

## Grupy poleceń

| Grupa | Po co | Polecenia |
|---|---|---|
| DQL | odczyt | SELECT |
| DML | zmiana danych | INSERT, UPDATE, DELETE |
| DDL | zmiana struktury | CREATE, ALTER, DROP, TRUNCATE |
| DCL | uprawnienia | GRANT, REVOKE |
| TCL | transakcje | COMMIT, ROLLBACK |

`DELETE` usuwa wybrane wiersze. `TRUNCATE` czyści całą tabelę. `DROP` usuwa tabelę razem ze strukturą.

## SELECT krok po kroku

```sql
SELECT imie, miasto            -- które kolumny (* = wszystkie)
FROM klienci                   -- z jakiej tabeli
WHERE miasto = 'Łódź'          -- które wiersze
  AND wiek >= 18
ORDER BY imie ASC              -- kolejność (DESC malejąco)
LIMIT 10;                      -- ile
```

**Warunki:**

| Zapis | Znaczenie |
|---|---|
| `LIKE 'A%'` | zaczyna się na A (`%` dowolny ciąg, `_` jeden znak) |
| `IN ('a','b')` | jedno z listy |
| `BETWEEN 1 AND 5` | od 1 do 5 włącznie |
| `IS NULL` | puste. **Nigdy** `= NULL` |
| `<>` lub `!=` | różne |

**Liczenie i grupowanie:**

```sql
SELECT miasto, COUNT(*) AS ile
FROM klienci
GROUP BY miasto
HAVING COUNT(*) > 5            -- filtr PO grupowaniu
ORDER BY ile DESC;
```

`WHERE` filtruje wiersze **przed** grupowaniem, `HAVING` filtruje grupy **po** nim. Funkcje: `COUNT, SUM, AVG, MIN, MAX`. `DISTINCT` usuwa powtórzenia.

**Łączenie tabel:**

```sql
SELECT k.imie, z.kwota
FROM klienci k
JOIN zamowienia z ON z.klient_id = k.id;
```

- `INNER JOIN` (czyli `JOIN`): tylko pasujące pary
- `LEFT JOIN`: wszyscy z lewej tabeli, a bez pary wartości NULL
- `RIGHT JOIN`: odwrotnie. `FULL JOIN`: wszystko

**Zmiany:**

```sql
INSERT INTO klienci (imie, miasto) VALUES ('Ola', 'Opole');
UPDATE klienci SET miasto = 'Gdynia' WHERE id = 7;
DELETE FROM klienci WHERE id = 7;
```

> Bez `WHERE` polecenia UPDATE i DELETE obejmą **całą** tabelę.

## WordPress od środka

Kandydaci opisywali zadanie z serwisem na WordPressie. Budowa jest zawsze taka sama:

1. Hasło do bazy leży otwartym tekstem w pliku **`wp-config.php`** (`DB_NAME`, `DB_USER`, `DB_PASSWORD`, `$table_prefix`).
2. Z tymi danymi zaloguj się do **phpMyAdmin** albo przez `mysql -u UŻYTKOWNIK -p BAZA`.
3. Tabele (prefiks zwykle `wp_`, ale bywa inny):

| Tabela | Co zawiera |
|---|---|
| `wp_users` | login, e-mail, hash hasła, data rejestracji |
| `wp_usermeta` | rola: `meta_key = 'wp_capabilities'`, wartość z `administrator` |
| `wp_posts` | wpisy. `post_status`: `publish`, `draft`, `private`, `trash` |
| `wp_comments` | komentarze z **adresem IP** autora |
| `wp_options` | ustawienia, m.in. adres strony i e-mail administratora |

**Kto jest administratorem?**

```sql
SELECT u.user_login, u.user_email
FROM wp_users u JOIN wp_usermeta m ON m.user_id = u.ID
WHERE m.meta_key = 'wp_capabilities' AND m.meta_value LIKE '%administrator%';
```

**Ukryte wpisy razem z autorem:**

```sql
SELECT p.post_title, p.post_status, u.user_email
FROM wp_posts p JOIN wp_users u ON u.ID = p.post_author
WHERE p.post_status <> 'publish';
```

> **Pułapka:** e-mail podany w treści ogłoszenia bywa fałszywy. Prawdziwy adres konta jest w tabeli użytkowników.

## SQL injection

Program skleja zapytanie z tym, co wpisał użytkownik:

```sql
SELECT * FROM users WHERE login = 'WPISANE' AND pass = '...'
```

Wpis `' OR '1'='1` zmienia sens warunku, bo jest on zawsze prawdziwy. Obrona to **zapytania parametryzowane** (prepared statements), a dodatkowo ograniczone uprawnienia konta bazy. W logach serwera szukaj `UNION SELECT`, `%27` (apostrof), `OR 1=1`, `sqlmap`.
