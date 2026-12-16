# Majha Travels

React + Vite se bani travel booking website (demo project).

## Chalane ka tareeka
Node.js 20.19+ ya 22.12+ chahiye.

    npm install
    npm run dev

Phir terminal me dikha link (http://localhost:5173) browser me kholo.

## Tests

    npm test

Test files `tests` folder me hain.

## Features
- Flights aur hotels search
- Holiday packages aur destinations
- Booking form (validation ke saath), My Bookings me dekhna aur hatana
- Har destination ka live mausam (Open-Meteo API)
- Loading aur error messages
- Mobile par bhi chalti hai

## Folder
- `src/pages`      : har page
- `src/components` : baar baar use hone wale hisse (Navbar, BookingForm...)
- `src/api`        : saari data requests
- `src/hooks`      : useFetch (data loading)
- `src/data`       : sample data

## Asli backend jodna
`.env.example` ko copy karke `.env` banao aur `VITE_API_URL` bharo.

## Note
Ye demo hai: data sample hai, payment aur login asli nahi hain.
