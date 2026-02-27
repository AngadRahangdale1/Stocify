# STOCKIFY 📈

A full-stack stock trading dashboard built with the MERN stack.  
It provides stock search, live market data (India), portfolio tracking, transactions, profile settings, and contact/query management.

---

## 🚀 Features

- Dark professional UI (trading-style theme)
- Authentication (Login/Signup)
- User profile + avatar upload
- Stock search with debounce
- Live stock details (India market)
  - Price, % change, OHLC, volume
  - Mini chart
  - Company info
- Buy/Sell action buttons (UI-ready)
- Portfolio and transaction pages
- Contact form with backend storage
- Settings page for profile updates
- Responsive navbar + sidebar layout

---

## 🛠 Tech Stack

### Frontend
- React
- Vite
- Tailwind CSS
- Axios
- React Router

### Backend
- Node.js
- Express.js
- MongoDB + Mongoose
- JWT Authentication
- Twelve Data API integration

---

## 📁 Project Structure

```text
Pep FInal Project (Angad)/
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── middleware/
│   ├── server.js
│   └── .env
└── frontend/
    ├── src/
    │   ├── components/
    │   ├── pages/
    │   ├── services/
    │   ├── App.jsx
    │   └── index.css
    └── vite.config.js
```

---

## ⚙️ Environment Variables

Create `backend/.env`:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret

TWELVE_DATA_API_KEY=your_twelve_data_api_key
TWELVE_RETRY_COOLDOWN_MS=60000
STOCK_POLL_INTERVAL_MS=10000
```

Create `frontend/.env`:

```env
VITE_API_URL=http://localhost:5000/api
VITE_STOCK_POLL_INTERVAL_MS=10000
```

---

## ▶️ Installation & Run

### 1) Backend
```bash
cd backend
npm install
npm run dev
```

### 2) Frontend
```bash
cd frontend
npm install
npm run dev
```

Frontend runs on: `http://localhost:5173`  
Backend runs on: `http://localhost:5000`

---

## 🔌 Main API Endpoints

### Auth
- `POST /api/auth/signup`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `PUT /api/auth/me`

### Stocks
- `GET /api/stocks/live/:symbol`
- `GET /api/stocks/history/:symbol`
- `GET /api/stocks/company/:symbol`
- `GET /api/stocks/details/:symbol`

### Queries
- `POST /api/queries`
- `GET /api/queries` (admin)
- `PUT /api/queries/:id/reply` (admin)

---

## ✅ Testing Checklist

- Login/Signup works
- Profile update works (including avatar)
- Navbar layout is correct
- Sidebar opens/closes correctly
- Stock details page loads data
- Polling updates stock data every 10s
- Contact form saves query in backend

---

## 📸 Screenshots (Optional)

Add screenshots here:
- Home
- Stocks
- Stock details
- Portfolio
- Settings
- Contact

---

## 🔒 Security Notes

- Do not commit `.env` files.
- Keep API keys only in backend `.env`.
- Add rate-limit handling and server-side validation for production.

---

## 📄 License

This project is for educational and portfolio use.  
Update license section as needed.

---

## 👤 Author

**Angad Rahangdale**  
Email: `angadkumaar82@gmail.com`  
Address: `14411 phagwara, lpu`