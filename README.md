
# 🌍 GeoQuiz

GeoQuiz to interaktywna aplikacja edukacyjna umożliwiająca
sprawdzenie wiedzy z geografii poprzez rozwiązywanie quizów
dotyczących flag, stolic oraz państw świata.

Projekt został wykonany jako aplikacja SPA (Single Page Application)
z wykorzystaniem biblioteki React.

## 🌐 Wersja online

https://geo-quiz-rose.vercel.app/

## Funkcjonalności

- Trzy tryby rozgrywki: flagi, stolice i państwa.
- Wybór jednego lub wielu kontynentów.
- Losowanie 10 pytań w każdej rozgrywce.
- Cztery warianty odpowiedzi na każde pytanie.
- Możliwość zatwierdzenia wybranej odpowiedzi.
- Oznaczanie poprawnych i błędnych odpowiedzi.
- Pasek postępu oraz naliczanie punktów.
- Polskie nazwy państw i stolic.
- Filtrowanie terytoriów zależnych.
- Historia wyników i statystyki użytkownika.
- Zapamiętywanie danych za pomocą localStorage.
- Internetowy ranking graczy.
- Formularz z walidacją pseudonimu.
- Obsługa błędów i stanów ładowania.
- Responsywny interfejs użytkownika.

## Zrzuty ekranu

### Strona główna

![Strona główna](screenshots/home.png)

### Rozgrywka

![Rozgrywka](screenshots/quiz.png)

### Ranking graczy

![Ranking graczy](screenshots/ranking.png)

## Wykorzystane technologie

| Technologia | Zastosowanie i uzasadnienie |
|---|---|
| React | Budowa interfejsu z wykorzystaniem komponentów wielokrotnego użytku. |
| Vite | Szybkie uruchamianie i kompilowanie aplikacji. |
| JavaScript | Logika aplikacji i przetwarzanie danych. |
| CSS | Indywidualna stylizacja oraz responsywność. |
| React Router | Nawigacja pomiędzy podstronami bez przeładowywania strony. |
| Fetch API | Komunikacja z zewnętrznymi interfejsami API. |
| JSON Server | Prosty backend REST API obsługujący ranking. |
| Lucide React | Spójne ikony interfejsu użytkownika. |
| localStorage | Zapisywanie historii wyników i preferencji użytkownika. |
| ESLint | Kontrola poprawności i jakości kodu. |
| Git i GitHub | Kontrola wersji i przechowywanie kodu źródłowego. |
| Vercel | Hosting frontendu aplikacji. |
| Render | Hosting backendu rankingu. |

## Instalacja i uruchomienie

### Wymagania

- Node.js
- npm
- Git (opcjonalnie, do pobrania repozytorium)

### Instalacja zależności

Po pobraniu projektu należy otworzyć jego główny katalog
w terminalu i wykonać polecenie:

```bash
npm install
```

### Uruchomienie aplikacji

```bash
npm run dev
```

Aplikacja będzie domyślnie dostępna pod adresem:

http://localhost:5173

### Kompilacja produkcyjna

```bash
npm run build
```

Gotowe pliki zostaną zapisane w katalogu `dist`.

### Sprawdzenie jakości kodu

```bash
npm run lint
```

## Konfiguracja API

Aplikacja wykorzystuje dwa interfejsy REST API
oraz zewnętrzne źródło grafik flag.

### Countries.dev

Adres:

https://countries.dev/countries

Metoda GET służy do pobierania danych geograficznych,
takich jak kody państw, stolice, regiony i subregiony.

Dane są następnie filtrowane i przekształcane
na format wykorzystywany przez aplikację.

### FlagCDN

Adres:

https://flagcdn.com/

Grafiki flag pobierane są na podstawie dwuliterowych
kodów państw.

### API rankingu

Adres produkcyjny:

https://geoquiz-drdr.onrender.com/leaderboard

| Metoda HTTP | Endpoint | Zastosowanie |
|---|---|---|
| GET | /leaderboard | Pobieranie wyników graczy. |
| POST | /leaderboard | Dodawanie nowego wyniku. |

Aplikacja domyślnie korzysta z publicznego API
udostępnionego na platformie Render.

### Opcjonalne uruchomienie lokalnego backendu

W osobnym terminalu należy wykonać:

```bash
npx json-server db.json --port 3001
```

Następnie w głównym katalogu projektu można utworzyć
plik `.env.local` z następującą zawartością:

```env
VITE_LEADERBOARD_URL=http://localhost:3001/leaderboard
```

Po zmianie konfiguracji należy ponownie uruchomić Vite.

Aplikacja nie wymaga kluczy API.

## Struktura projektu

```text
projekt-react/
├── public/
├── screenshots/
│   ├── home.png
│   ├── quiz.png
│   └── ranking.png
├── src/
│   ├── components/
│   │   ├── ContinentSelector.jsx
│   │   ├── Footer.jsx
│   │   ├── LeaderboardForm.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProgressBar.jsx
│   │   ├── Question.jsx
│   │   └── QuizCard.jsx
│   ├── pages/
│   │   ├── About.jsx
│   │   ├── Home.jsx
│   │   ├── Quiz.jsx
│   │   ├── Ranking.jsx
│   │   └── Results.jsx
│   ├── services/
│   │   ├── api.js
│   │   └── leaderboard.js
│   ├── utils/
│   │   ├── capitals.js
│   │   ├── continents.js
│   │   ├── quiz.js
│   │   └── storage.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── db.json
├── package.json
├── package-lock.json
├── vite.config.js
├── vercel.json
├── index.html
├── .gitignore
└── README.md
```

## Diagram komponentów

```mermaid
graph TD
    App --> Navbar
    App --> Home
    App --> Quiz
    App --> Results
    App --> Ranking
    App --> About
    App --> Footer

    Navbar --> ContinentSelector
    Home --> QuizCard
    Quiz --> QuizGame
    QuizGame --> ProgressBar
    QuizGame --> Question
    QuizGame --> LeaderboardForm
```

Główny komponent App odpowiada za strukturę aplikacji
oraz routing. Poszczególne podstrony korzystają
z mniejszych komponentów odpowiedzialnych za konkretne
elementy interfejsu.

## Zarządzanie stanem aplikacji

W projekcie wykorzystano hooki React:

- `useState` – przechowywanie aktualnego pytania,
  punktacji, odpowiedzi, wyników oraz stanu formularza.
- `useEffect` – pobieranie danych z API.
- `useSearchParams` – odczytywanie wybranego trybu quizu
  z adresu URL.
- `useLocation` – sprawdzanie aktualnej podstrony.

Dane przekazywane są pomiędzy komponentami za pomocą propsów.

Historia wyników oraz wybrane kontynenty przechowywane
są w localStorage, dzięki czemu pozostają dostępne
po odświeżeniu strony.

## Przykłady kodu

### Pobieranie danych metodą GET

```javascript
export async function getLeaderboard() {
  const response = await fetch(API_URL)

  if (!response.ok) {
    throw new Error('Nie udało się pobrać rankingu.')
  }

  return await response.json()
}
```

Funkcja pobiera wyniki graczy z API i sprawdza,
czy żądanie zakończyło się poprawnie.

### Wysyłanie danych metodą POST

```javascript
export async function postResult(result) {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(result)
  })

  if (!response.ok) {
    throw new Error('Nie udało się przesłać wyniku.')
  }

  return await response.json()
}
```

Funkcja przesyła wynik gracza do backendu
w formacie JSON.

### Filtrowanie kontynentów

```javascript
const filteredCountries = data.filter(
  country => continents.includes(country.continent)
)
```

Filtrowanie pozwala ograniczyć pytania oraz warianty
odpowiedzi do kontynentów wybranych przez użytkownika.

### Walidacja formularza

```javascript
const name = nickname.trim()

if (name.length < 3 || name.length > 20) {
  setError('Pseudonim musi mieć od 3 do 20 znaków.')
  return
}
```

Walidacja zapobiega przesyłaniu pseudonimów
o nieprawidłowej długości. Formularz sprawdza również
dozwolone znaki.

### Polskie nazwy państw

```javascript
const regionNames = new Intl.DisplayNames(
  ['pl'],
  { type: 'region' }
)
```

Wbudowany mechanizm JavaScript umożliwia uzyskanie
polskich nazw państw na podstawie ich kodów.

Do tłumaczenia stolic wykorzystano dodatkowy słownik
znajdujący się w pliku `capitals.js`.

## Napotkane problemy i rozwiązania

| Problem | Rozwiązanie |
|---|---|
| Problemy z dostępnością pierwotnego API geograficznego. | Zastosowanie Countries.dev. |
| Angielskie nazwy państw. | Wykorzystanie Intl.DisplayNames. |
| Angielskie nazwy stolic. | Utworzenie słownika polskich nazw stolic. |
| Obecność terytoriów zależnych. | Filtrowanie danych za pomocą pola independent. |
| Podział Ameryki na dwa kontynenty. | Wykorzystanie informacji o subregionach. |
| Zachowanie wyników po odświeżeniu. | Zastosowanie localStorage. |
| Backend dostępny jedynie lokalnie. | Wdrożenie JSON Server na Renderze. |
| Obsługa adresów podstron po wdrożeniu. | Konfiguracja przekierowań w vercel.json. |

## Testowanie aplikacji

Podczas tworzenia projektu sprawdzano:

- Działanie wszystkich trybów rozgrywki.
- Filtrowanie kontynentów.
- Poprawność naliczania punktów.
- Zatwierdzanie odpowiedzi.
- Zapisywanie historii wyników.
- Walidację formularza.
- Komunikację z API za pomocą GET i POST.
- Działanie aplikacji na urządzeniach mobilnych.
- Działanie opublikowanej wersji aplikacji.

Do kontroli jakości kodu wykorzystano ESLint,
a poprawność kompilacji sprawdzano poleceniem
`npm run build`.

## Znane ograniczenia

- Darmowy serwer Render może przechodzić w stan uśpienia,
  co wydłuża pierwsze pobranie rankingu.
- Wyniki rankingu mogą zostać utracone po restarcie
  lub ponownym wdrożeniu backendu.
- Ranking ma charakter demonstracyjny i nie posiada
  zabezpieczeń przed fałszowaniem wyników.
- Aplikacja wymaga połączenia z internetem do pobierania
  danych geograficznych i grafik flag.
- Historia lokalna jest przypisana do konkretnej
  przeglądarki.
- Aktualność danych geograficznych zależy częściowo
  od zewnętrznego API i słownika tłumaczeń.

## Plany dalszego rozwoju

- Dodanie różnych poziomów trudności.
- Możliwość wyboru liczby pytań.
- Dodanie limitu czasu na odpowiedź.
- Rozbudowanie statystyk użytkownika.
- Filtrowanie rankingu według trybu i kontynentów.
- Wprowadzenie kont użytkowników.
- Zastosowanie trwałej bazy danych.
- Dodanie zabezpieczeń rankingu.
- Rozbudowanie quizu o mapy świata.

## Podsumowanie

GeoQuiz łączy naukę geografii z interaktywną rozgrywką.
Projekt wykorzystuje komponentową architekturę React,
routing, zarządzanie stanem, komunikację z REST API,
walidację formularzy oraz lokalne przechowywanie danych.

Aplikacja została wdrożona w internecie z wykorzystaniem
platform Vercel i Render.

## Autor

Projekt edukacyjny wykonany w 2026 roku.
