# 🚀 Task Manager API

A **Scalable REST API** with **JWT Authentication** & **Role-Based Access Control**, built with FastAPI + MySQL + React.js

![Python](https://img.shields.io/badge/Python-3.11-blue?style=for-the-badge&logo=python)
![FastAPI](https://img.shields.io/badge/FastAPI-0.111-green?style=for-the-badge&logo=fastapi)
![MySQL](https://img.shields.io/badge/MySQL-8.0-orange?style=for-the-badge&logo=mysql)
![React](https://img.shields.io/badge/React-18-blue?style=for-the-badge&logo=react)
![JWT](https://img.shields.io/badge/JWT-Auth-red?style=for-the-badge)

---

## 📸 Screenshots

### 🔐 Login Page
<!-- Add your Login page screenshot here -->
<img width="1918" height="907" alt="Screenshot 2026-05-18 160014" src="https://github.com/user-attachments/assets/442a584b-65f4-4194-820e-9c1859afadd3" />

---

### 📝 Register Page
<!-- Add your Register page screenshot here -->
<img width="1918" height="910" alt="Screenshot 2026-05-18 155949" src="https://github.com/user-attachments/assets/b4aa1d80-9349-46bd-bab7-9d86122c618c" />

---

### ✅ Dashboard — Task Manager
<!-- Add your Dashboard/Task creation screenshot here -->
<img width="1918" height="913" alt="Screenshot 2026-05-18 160055" src="https://github.com/user-attachments/assets/806ea0ee-526d-4e75-89b9-6faeabba240b" />

---

## ✨ Features

- ✅ User Registration & Login with **JWT Authentication**
- ✅ **Password Hashing** using bcrypt
- ✅ **Role-Based Access Control** (User & Admin)
- ✅ Full **CRUD** for Tasks (Create, Read, Update, Delete)
- ✅ **API Versioning** (`/api/v1/`)
- ✅ Auto-generated **Swagger Documentation**
- ✅ Input **Validation** via Pydantic
- ✅ **CORS** enabled for frontend integration
- ✅ Scalable & modular project structure

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Backend | FastAPI (Python 3.11) |
| Database | MySQL + SQLAlchemy ORM |
| Authentication | JWT (python-jose) + bcrypt |
| Frontend | React.js + Vite + Tailwind CSS |
| API Docs | Swagger UI (auto-generated) |
| Server | Uvicorn |

---

## 📁 Project Structure

```
taskmanager-api/
├── backend/
│   ├── app/
│   │   ├── api/v1/endpoints/
│   │   │   ├── auth.py         # Register & Login
│   │   │   └── tasks.py        # Task CRUD + RBAC
│   │   ├── core/
│   │   │   ├── config.py       # Environment config
│   │   │   └── security.py     # JWT + bcrypt
│   │   ├── db/
│   │   │   └── database.py     # DB connection
│   │   ├── models/
│   │   │   └── models.py       # SQLAlchemy models
│   │   └── schemas/
│   │       ├── user.py         # User schemas
│   │       └── task.py         # Task schemas
│   ├── main.py
│   ├── requirements.txt
│   └── .env.example
└── frontend/
    └── src/
        ├── pages/
        │   ├── Login.jsx
        │   ├── Register.jsx
        │   └── Dashboard.jsx
        ├── utils/
        │   └── api.js
        ├── App.jsx
        └── main.jsx
```

---

## ⚡ Getting Started

### Prerequisites
- Python 3.11
- Node.js 18+
- MySQL

### Backend Setup

```bash
# 1. Clone the repo
git clone https://github.com/YOUR_USERNAME/taskmanager-api.git
cd taskmanager-api/backend

# 2. Create virtual environment
py -3.11 -m venv venv
venv\Scripts\activate  # Windows
source venv/bin/activate  # Linux/Mac

# 3. Install dependencies
pip install -r requirements.txt
pip install bcrypt==4.0.1

# 4. Setup environment variables
cp .env.example .env
# Edit .env and add your MySQL password

# 5. Create MySQL database
# Run in MySQL: CREATE DATABASE taskdb;

# 6. Start server
uvicorn main:app --reload
```

### Frontend Setup

```bash
cd ../frontend
npm install
npm run dev
```

| Service | URL |
|---------|-----|
| Backend API | http://localhost:8000 |
| Swagger Docs | http://localhost:8000/docs |
| Frontend | http://localhost:5173 |

---

## 📡 API Endpoints

### Auth (Public)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/v1/auth/register` | Register new user |
| POST | `/api/v1/auth/login` | Login & get JWT token |

### Tasks (JWT Required)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/tasks/` | Get my tasks |
| POST | `/api/v1/tasks/` | Create task |
| GET | `/api/v1/tasks/{id}` | Get single task |
| PUT | `/api/v1/tasks/{id}` | Update task |
| DELETE | `/api/v1/tasks/{id}` | Delete task |
| GET | `/api/v1/tasks/admin/all` | Get all tasks (Admin only) |

---

## 🗄️ Database Schema

```
users
├── id (PK)
├── email (unique)
├── username (unique)
├── hashed_password
├── role (user/admin)
├── is_active
└── created_at

tasks
├── id (PK)
├── title
├── description
├── is_completed
├── created_at
├── updated_at
└── owner_id (FK → users.id)
```

---

## 🔐 Security

- Passwords hashed with **bcrypt**
- JWT tokens signed with **HS256**
- Token expiry: **30 minutes**
- Role-based access: **user** vs **admin**
- SQL injection protection via **SQLAlchemy ORM**
- Input sanitization via **Pydantic**

---

## 📈 Scalability Notes

- **Modular structure** — easy to add new modules (products, orders, etc.)
- **API Versioning** (`/api/v1/`) — supports backward compatibility
- **Can be extended with:**
  - 🔴 Redis caching for frequent queries
  - 🐳 Docker + Docker Compose for containerization
  - ⚖️ Load balancing with Nginx
  - 🏗️ Microservices architecture for scaling individual services

---

## 📄 License

MIT License — feel free to use this project.

---

> Built with ❤️ by Aman<img width="1918" height="907" alt="Screenshot 2026-05-18 160014" src="https://github.com/user-attachments/assets/f73d8f01-7020-42e6-ad2d-400af86b70e0" />
