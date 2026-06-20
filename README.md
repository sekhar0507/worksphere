# WorkSphere — Modern Project Management Portal

A full-stack, production-ready task management application with analytics, search, filtering, and workflow tracking. Built with React.js, Node.js, Express.js, and MongoDB.

![WorkSphere](https://img.shields.io/badge/WorkSphere-v1.0.0-blue?style=for-the-badge)
![License](https://img.shields.io/badge/license-ISC-green?style=for-the-badge)

---

## ✨ Features

- **JWT Authentication** — Secure register/login with token-based auth
- **Full CRUD** — Create, read, update, and delete tasks
- **Dashboard Analytics** — Real-time statistics for task statuses
- **Search & Filter** — Debounced search, status filtering, sort options
- **Pagination** — Navigate through paginated results
- **Dark Mode** — System-aware theme with localStorage persistence
- **Responsive Design** — Mobile-first with table (desktop) and card (mobile) layouts
- **Form Validation** — Client-side and server-side validation
- **Error Handling** — Centralized error middleware with toast notifications
- **Security** — Helmet, CORS, bcrypt password hashing, input validation

---

## 🛠 Technology Stack

### Frontend
| Technology | Purpose |
|---|---|
| React.js 19 | UI Library |
| Vite | Build Tool |
| Tailwind CSS 4 | Styling |
| React Router DOM | Routing |
| Axios | HTTP Client |
| React Icons | Icon Library |
| Context API | State Management |

### Backend
| Technology | Purpose |
|---|---|
| Node.js | Runtime |
| Express.js | Web Framework |
| MongoDB + Mongoose | Database + ODM |
| JWT | Authentication |
| bcryptjs | Password Hashing |
| express-validator | Input Validation |
| Helmet | Security Headers |
| Morgan | Request Logging |

### Testing
| Technology | Purpose |
|---|---|
| Jest | Test Framework |
| Supertest | HTTP Assertions |

---

## 📁 Folder Structure

```
WorkSphere/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/       # Reusable UI components
│   │   ├── pages/            # Page components (Login, Dashboard, etc.)
│   │   ├── services/         # API service layer (Axios)
│   │   ├── context/          # React Context providers
│   │   ├── hooks/            # Custom hooks
│   │   ├── utils/            # Constants and utilities
│   │   ├── App.jsx           # Root component
│   │   ├── routes.jsx        # Route configuration
│   │   └── main.jsx          # Entry point
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── backend/
│   ├── config/               # Database configuration
│   ├── controllers/          # Route handlers
│   ├── middleware/            # Auth, validation, error middleware
│   ├── models/               # Mongoose schemas
│   ├── routes/               # Express routes
│   ├── tests/                # Jest + Supertest tests
│   ├── server.js             # Express entry point
│   ├── .env.example          # Environment template
│   └── package.json
└── README.md
```

---

## 🚀 Installation & Setup

### Prerequisites

- **Node.js** v18+ 
- **MongoDB** (local installation or [MongoDB Atlas](https://www.mongodb.com/atlas))
- **npm** or **yarn**

### 1. Clone the repository

```bash
git clone <repository-url>
cd WorkSphere
```

### 2. Backend Setup

```bash
cd backend
cp .env.example .env    # Copy and edit environment variables
npm install
npm run dev
```

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The frontend runs on `http://localhost:5173` and proxies API requests to `http://localhost:5000`.

---

## ⚙️ Environment Variables

Create a `.env` file in the `backend/` directory:

```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/worksphere
JWT_SECRET=your_secure_secret_key
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:5173
```

> **Important:** Change `JWT_SECRET` to a strong, unique value in production.

---

## 📡 API Documentation

### Base URL

```
http://localhost:5000/api
```

### Authentication

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/auth/register` | Register new user | No |
| POST | `/auth/login` | Login user | No |
| GET | `/auth/me` | Get current user | Yes |

#### Register

```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "sekhar",
  "email": "saisekhar179@gmail.com",
  "password": "123456"
}
```

#### Login

```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "saisekhar179@gmail.com",
  "password": "123456"
}
```

**Response:**

```json
{
  "success": true,
  "token": "JWT_TOKEN",
  "user": { "id": "...", "name": "sekhar", "email": "saisekhar179@gmail.com" }
}
```

### Tasks (All require `Authorization: Bearer <token>`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/tasks` | Get tasks (with search, filter, sort, pagination) |
| GET | `/tasks/stats` | Get task statistics |
| GET | `/tasks/:id` | Get single task |
| POST | `/tasks` | Create task |
| PUT | `/tasks/:id` | Update task |
| DELETE | `/tasks/:id` | Delete task |

#### Query Parameters (GET /tasks)

```
?page=1&limit=10&status=Pending&search=login&sort=desc
```

| Param | Type | Default | Description |
|-------|------|---------|-------------|
| page | number | 1 | Page number |
| limit | number | 10 | Items per page |
| status | string | — | Filter: Pending, In Progress, Completed |
| search | string | — | Search title/description |
| sort | string | desc | Sort by date: asc or desc |

#### Create Task

```http
POST /api/tasks
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Build Login Page",
  "description": "Create a responsive login page using React with form validation",
  "status": "Pending"
}
```

#### Validation Rules

| Field | Rules |
|-------|-------|
| title | Required, 3-100 characters |
| description | Required, min 20 characters |
| status | Pending \| In Progress \| Completed |

---

## 🧪 Testing

Run backend tests:

```bash
cd backend
npm test
```

Tests cover:
- ✅ User registration (success + validation failures)
- ✅ User login (success + wrong credentials)
- ✅ Protected route access (with/without token)
- ✅ Task CRUD operations
- ✅ Task search, filter, pagination
- ✅ Task validation rules
- ✅ Task ownership enforcement

---

## 📸 Screenshots

> Add screenshots of your running application here.

| Page | Description |
|------|-------------|
| Login | Gradient background, glass card form |
| Register | Account creation with validation |
| Dashboard | Statistics cards + task table/cards |
| Add Task | Form with character counters |
| Dark Mode | Full dark theme support |

---

## 💡 Assumptions

1. MongoDB is running locally or Atlas URI is configured
2. Node.js v18+ is installed
3. Each user can only see and manage their own tasks
4. JWT tokens expire after 7 days (configurable)
5. Tailwind CSS v4 is used (with `@tailwindcss/vite` plugin)

---

## 🔮 Future Enhancements

- [ ] Password reset via email
- [ ] Task priorities (Low, Medium, High)
- [ ] Task due dates and reminders
- [ ] Team collaboration and task assignment
- [ ] File attachments on tasks
- [ ] Activity log / audit trail
- [ ] Export tasks as CSV/PDF
- [ ] WebSocket real-time updates
- [ ] OAuth (Google/GitHub) login
- [ ] CI/CD pipeline with GitHub Actions

---

## 🗄️ MySQL Adaptation

The codebase uses MongoDB/Mongoose. To adapt for MySQL:

1. Replace Mongoose with **Sequelize**
2. Update `backend/config/db.js` to use Sequelize connection
3. Convert Mongoose schemas in `models/` to Sequelize model definitions
4. Update controllers to use Sequelize query methods

Each model file contains inline comments showing the equivalent Sequelize schema.

---

## 🚢 Deployment

### Backend (e.g., Railway, Render, Heroku)

1. Set environment variables in the hosting dashboard
2. Set `NODE_ENV=production`
3. Build command: `npm install`
4. Start command: `npm start`

### Frontend (e.g., Vercel, Netlify)

1. Build command: `npm run build`
2. Output directory: `dist`
3. Set the API base URL environment variable to point to your deployed backend

### Full-Stack on Single Server

The backend serves the frontend build in production mode:

```bash
# Build frontend
cd frontend && npm run build

# Start backend (serves frontend from dist/)
cd ../backend && NODE_ENV=production npm start
```

---

## 📝 Live Demo

> Deploy and add your live demo link here.

---

## 📄 License

ISC License
