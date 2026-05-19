# SmartMealAI — Full-Stack MERN + Gemini AI

A premium AI-powered meal planning platform built with the MERN stack and Google Gemini.

---

## Project Structure

```
SmartMealAI/
├── frontend/      # React + Vite + Tailwind
└── backend/       # Node.js + Express + MongoDB
```

---

## Prerequisites

- Node.js v18+
- npm v9+
- A free [MongoDB Atlas](https://cloud.mongodb.com) cluster
- A [Gemini API key](https://aistudio.google.com/app/apikey)
- (Optional) A [Cloudinary](https://cloudinary.com) account for image uploads

---

## Setup — Step by Step

### 1. Clone / unzip the project

```bash
cd SmartMealAI
```

---

### 2. Backend setup

```bash
cd backend
npm install
```

**Create your `.env` file:**

```bash
cp .env.example .env
```

Open `.env` and fill in every value:

| Variable | Where to get it |
|---|---|
| `MONGO_URI` | MongoDB Atlas → Connect → Drivers |
| `JWT_SECRET` | Run: `node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"` |
| `GEMINI_API_KEY` | https://aistudio.google.com/app/apikey |
| `CLOUDINARY_*` | https://cloudinary.com (optional) |
| `CLIENT_URL` | `http://localhost:5173` for local dev |

**Start the backend:**

```bash
npm run dev     # development (nodemon)
npm start       # production
```

The backend runs at **http://localhost:5000**

---

### 3. Frontend setup

```bash
cd ../frontend
npm install
```

**Create your `.env` file:**

```bash
cp .env.example .env
```

In development, Vite proxies `/api` to `localhost:5000` automatically — you don't need to change anything.

For production, set `VITE_API_URL` to your deployed backend URL.

**Start the frontend:**

```bash
npm run dev
```

The app runs at **http://localhost:5173**

---

## API Endpoints

### Auth
| Method | Route | Description | Auth |
|---|---|---|---|
| POST | `/api/auth/register` | Create account | Public |
| POST | `/api/auth/login` | Login, returns JWT | Public |
| GET | `/api/auth/me` | Get current user | Private |
| PUT | `/api/auth/preferences` | Update preferences | Private |

### Meals
| Method | Route | Description | Auth |
|---|---|---|---|
| POST | `/api/meals/generate` | Generate AI meal plan | Private |
| GET | `/api/meals` | Get all user plans | Private |
| GET | `/api/meals/:id` | Get single plan | Private |
| PUT | `/api/meals/:id/save` | Toggle save | Private |
| DELETE | `/api/meals/:id` | Delete plan | Private |

### Recipes
| Method | Route | Description | Auth |
|---|---|---|---|
| GET | `/api/recipes` | All community recipes | Public |
| GET | `/api/recipes/:id` | Single recipe + reviews | Public |
| POST | `/api/recipes` | Create recipe | Private |
| PUT | `/api/recipes/:id/like` | Toggle like | Private |
| POST | `/api/recipes/:id/reviews` | Add review | Private |

### Community
| Method | Route | Description | Auth |
|---|---|---|---|
| GET | `/api/community/trending` | Trending recipes | Public |
| GET | `/api/community/recent` | Recent recipes | Public |

---

## How JWT Auth Works

1. User registers or logs in → backend returns a signed JWT token
2. Frontend stores the token in `localStorage` as `sma_token`
3. All subsequent API calls attach `Authorization: Bearer <token>` header
4. The `protect` middleware on the backend verifies the token on every protected route
5. Tokens expire after 7 days (configurable via `JWT_EXPIRES_IN` in `.env`)

---

## Deployment

### Backend → Render / Railway
1. Push to GitHub
2. Create a new Web Service on Render
3. Set all `.env` variables in the Render dashboard
4. Build command: `npm install` | Start command: `npm start`

### Frontend → Vercel
1. Push `frontend/` to GitHub (or a subdirectory)
2. Create new Vercel project
3. Set `VITE_API_URL` to your Render backend URL
4. Framework preset: **Vite**

### Database → MongoDB Atlas
Already cloud-hosted — just use the connection string from Atlas in `MONGO_URI`.

---

## Features

- AI meal plan generation (Gemini 1.5 Flash)
- JWT authentication with bcrypt password hashing
- Protected routes on both frontend and backend
- Grocery checklist with checkoff state
- Budget tracking and savings estimation
- Community recipe feed with likes & reviews
- Allergen management
- Saved plans library
- Fully responsive (desktop, tablet, mobile)
- Premium Poppins-based design system

---

## Tech Stack

| Layer | Tech |
|---|---|
| Frontend | React 18, Vite, Tailwind CSS, React Router v6 |
| Backend | Node.js, Express.js, MongoDB, Mongoose |
| Auth | JWT + bcryptjs |
| AI | Google Gemini 1.5 Flash (`@google/generative-ai`) |
| Images | Multer + Cloudinary (optional) |
| Validation | express-validator (backend), Zod-ready (frontend) |
