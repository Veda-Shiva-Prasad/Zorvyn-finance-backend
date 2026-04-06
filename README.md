# 💰 Zorvyn Finance Backend

A complete Finance Data Processing and Access Control Backend with a role-based frontend dashboard. Built for the Zorvyn FinTech - Backend Developer Intern assignment.

---

## 🚀 Live Demo

> Run locally using the setup steps below.

- **Backend API:** `http://localhost:5000`
- **Frontend:** Open `frontend/index.html` in browser (or serve with Live Server)

---

## ✅ Assignment Requirements Fulfilled

| Requirement                          | Status  |
| ------------------------------------ | ------- |
| User & Role Management               | ✅ Done |
| Financial Records CRUD               | ✅ Done |
| Dashboard Summary APIs               | ✅ Done |
| Access Control (RBAC)                | ✅ Done |
| Input Validation & Error Handling    | ✅ Done |
| Data Persistence (JSON file storage) | ✅ Done |
| Frontend Dashboard (Bonus)           | ✅ Done |
| Pagination & Filtering (Bonus)       | ✅ Done |

---

## 🛠️ Tech Stack

| Layer          | Technology                      |
| -------------- | ------------------------------- |
| Backend        | Node.js + Express.js            |
| Authentication | JWT + bcryptjs                  |
| Storage        | JSON file-based storage         |
| Frontend       | HTML5, CSS3, Vanilla JavaScript |
| Dev Server     | Nodemon                         |

---

## 📁 Project Structure

```
zorvyn-finance/
├── server.js               # Express app entry point
├── database.js             # JSON file read/write operations
├── .env                    # Environment variables
├── data/
│   ├── users.json          # User data store
│   └── transactions.json   # Transaction data store
├── middleware/
│   └── auth.js             # JWT authentication + role authorization
├── routes/
│   ├── users.js            # Auth & user management routes
│   ├── transactions.js     # Transaction CRUD routes
│   └── dashboard.js        # Analytics & summary routes
├── utils/
│   └── validation.js       # Input validation helpers
└── frontend/
    ├── index.html          # Login & Register page
    ├── dashboard.html      # Viewer & Analyst dashboard
    ├── admin.html          # Admin panel
    └── style.css           # Shared styles
```

---

## 🔧 Installation & Setup

### Prerequisites

- Node.js v14 or higher
- npm v6 or higher

### Steps

**1. Clone the repository**

```bash
git clone https://github.com/Veda-Shiva-Prasad/zorvyn-finance.git
cd zorvyn-finance
```

**2. Install dependencies**

```bash
npm install
```

**3. Create `.env` file in root**

```
PORT=5000
JWT_SECRET=zorvyn_super_secret_key_change_this_in_production
```

**4. Start the backend server**

```bash
npm run dev
```

Server runs at: `http://localhost:5000`

**5. Open the frontend**

Open `frontend/index.html` directly in your browser, or use VS Code Live Server extension.

---

## 🔐 Role-Based Access Control

| Role        | Permissions                                                                |
| ----------- | -------------------------------------------------------------------------- |
| **Viewer**  | Read-only: view dashboard summary, category breakdown, recent transactions |
| **Analyst** | Viewer permissions + create and update transactions, view trends           |
| **Admin**   | Full access: manage users (roles, status), all transaction operations      |

---

## 👥 Default Test Users

| Role    | Email               | Password    |
| ------- | ------------------- | ----------- |
| Admin   | admin@example.com   | admin123    |
| Analyst | analyst@example.com | password123 |
| Viewer  | viewer@example.com  | password123 |

> You can also register new users from the frontend Register page.

---

## 📡 API Endpoints

### Auth & User Management — `/api/users`

| Method | Endpoint                | Description                 | Access |
| ------ | ----------------------- | --------------------------- | ------ |
| POST   | `/api/users/register`   | Register a new user         | Public |
| POST   | `/api/users/login`      | Login and receive JWT token | Public |
| GET    | `/api/users`            | Get all users               | Admin  |
| PUT    | `/api/users/:id/role`   | Update user role            | Admin  |
| PATCH  | `/api/users/:id/status` | Activate or deactivate user | Admin  |

---

### Transactions — `/api/transactions`

| Method | Endpoint                | Description                              | Access            |
| ------ | ----------------------- | ---------------------------------------- | ----------------- |
| POST   | `/api/transactions`     | Create a transaction                     | Analyst, Admin    |
| GET    | `/api/transactions`     | List transactions (filters + pagination) | All authenticated |
| GET    | `/api/transactions/:id` | Get single transaction                   | All authenticated |
| PUT    | `/api/transactions/:id` | Update a transaction                     | Analyst, Admin    |
| DELETE | `/api/transactions/:id` | Delete a transaction                     | Admin             |

**Query Parameters for GET `/api/transactions`:**

| Parameter   | Description                   | Example                 |
| ----------- | ----------------------------- | ----------------------- |
| `type`      | Filter by income or expense   | `?type=income`          |
| `category`  | Filter by category name       | `?category=Salary`      |
| `startDate` | Filter from date (YYYY-MM-DD) | `?startDate=2026-01-01` |
| `endDate`   | Filter to date (YYYY-MM-DD)   | `?endDate=2026-04-06`   |
| `page`      | Page number (default: 1)      | `?page=2`               |
| `limit`     | Items per page (default: 50)  | `?limit=10`             |

---

### Dashboard Analytics — `/api/dashboard`

| Method | Endpoint                       | Description                             | Access            |
| ------ | ------------------------------ | --------------------------------------- | ----------------- |
| GET    | `/api/dashboard/summary`       | Total income, expenses, net balance     | All authenticated |
| GET    | `/api/dashboard/category-wise` | Category-wise income and expense totals | All authenticated |
| GET    | `/api/dashboard/recent`        | Recent transactions (default: last 10)  | All authenticated |
| GET    | `/api/dashboard/trends`        | Monthly or weekly trends                | Analyst, Admin    |

**Query Parameters for `/api/dashboard/trends`:**

| Parameter | Description                     | Example          |
| --------- | ------------------------------- | ---------------- |
| `period`  | `monthly` (default) or `weekly` | `?period=weekly` |

---

## 🧪 Testing with cURL

**Register a user**

```bash
curl -X POST http://localhost:5000/api/users/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"test123","role":"viewer"}'
```

**Login**

```bash
curl -X POST http://localhost:5000/api/users/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"admin123"}'
```

**Create a transaction (use token from login)**

```bash
curl -X POST http://localhost:5000/api/transactions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{"amount":5000,"type":"income","category":"Salary","date":"2026-04-06","notes":"Monthly salary"}'
```

**Get dashboard summary**

```bash
curl -X GET http://localhost:5000/api/dashboard/summary \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**Get transactions with filters**

```bash
curl -X GET "http://localhost:5000/api/transactions?type=expense&page=1&limit=10" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## 📝 Assumptions Made

- **Storage:** JSON file storage was used instead of a database for zero-setup portability. The architecture is designed so switching to MongoDB or PostgreSQL would only require changing `database.js`.
- **User IDs:** `Date.now()` is used for unique ID generation — sufficient for this scale.
- **Authentication:** JWT tokens expire after 24 hours.
- **Password Hashing:** bcrypt with 10 salt rounds.
- **Date Format:** All dates use `YYYY-MM-DD` format; timestamps use ISO 8601.
- **Categories:** No predefined category list — users can enter any category string.
- **Roles on Register:** The register endpoint accepts a role field. In a production system, role assignment would be admin-only.

---

## ⚠️ Known Tradeoffs

- JSON file storage does not support concurrent writes safely — acceptable for this assignment scope, not for production.
- No rate limiting implemented (noted as optional in requirements).
- No unit tests — focused on clean implementation within the time constraint.

---

## 👨‍💻 Author

**Veda Shiva Prasad**
MCA Graduate | Full Stack Developer
GitHub: [github.com/Veda-Shiva-Prasad](https://github.com/Veda-Shiva-Prasad)

---

## 📅 Submitted

April 2026 — Zorvyn FinTech, Backend Developer Intern Assignment
