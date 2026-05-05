# 🏥 MediCare — Online Doctor Appointment System

A full-stack hospital management web application where patients can register, book appointments, track status, and leave feedback — all through a clean web interface accessible at `http://localhost:5000`.

---

## 🖥️ Pages

| Page | URL | Description |
|------|-----|-------------|
| Home | `/` | Landing page |
| Login / Register | `/login.html` | Patient authentication |
| Book Appointment | `/book.html` | Book a doctor appointment |
| Track Status | `/status.html` | Track appointment by Booking ID |
| Feedback | `/feedback.html` | Submit & view patient reviews |
| Admin Panel | `/admin.html` | Manage appointments, doctors, patients |
| Doctors | `/doctors.html` | View all doctors |
| About / Contact | `/about.html` | About page with contact form |

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | HTML5, CSS3, Vanilla JavaScript |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Auth | JWT (JSON Web Tokens), bcrypt.js |
| Other | CORS, dotenv |

---

## 📁 Project Structure

```
MediCare/
├── backend/
│   ├── server.js              # Entry point — runs the server
│   ├── package.json           # Dependencies
│   ├── .env                   # Config (port, MongoDB URI, JWT secret)
│   ├── db/
│   │   └── index.js           # MongoDB connection & all schemas
│   ├── middleware/
│   │   └── auth.js            # JWT authentication middleware
│   └── routes/
│       ├── auth.js            # POST /api/auth/register, /login, /admin/login
│       ├── appointments.js    # Booking, cancel, status, admin management
│       ├── doctors.js         # Doctor list & availability toggle
│       ├── feedback.js        # Submit & view patient feedback
│       ├── admin.js           # Dashboard stats & patient management
│       ├── status.js          # Public appointment status check
│       └── messages.js        # Contact form messages
│
├── frontend/
│   ├── api.js                 # Frontend API client (connects HTML to backend)
│   ├── index.html             # Home page
│   ├── login.html             # Patient login & register
│   ├── book.html              # Book appointment with payment
│   ├── status.html            # Track appointment status
│   ├── feedback.html          # Patient reviews
│   ├── admin.html             # Admin dashboard
│   ├── doctors.html           # Doctors listing
│   └── about.html             # About + contact form
│
├── .gitignore
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- [Node.js v18+](https://nodejs.org/)
- [MongoDB](https://www.mongodb.com/try/download/community)

### Installation

**1. Clone the repository**
```bash
git clone https://github.com/your-username/medicare.git
cd medicare
```

**2. Start MongoDB** *(Windows — run CMD as Administrator)*
```bash
net start MongoDB
```

**3. Install dependencies**
```bash
cd backend
npm install
```

**4. Configure environment** *(optional — defaults work for local dev)*
```bash
# backend/.env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/medicare
JWT_SECRET=your_secret_key_here
```

**5. Start the server**
```bash
npm start
```

**6. Open in browser**
```
http://localhost:5000
```

---

## 🔐 Default Credentials

| Role | Username | Password |
|------|----------|----------|
| Admin | `admin` | `admin123` |

> ⚠️ Change the admin password after first login.

---

## 📡 API Endpoints

### Auth
```
POST   /api/auth/register          Register a new patient
POST   /api/auth/login             Patient login
POST   /api/auth/admin/login       Admin login
POST   /api/auth/admin/change-password
GET    /api/auth/me                Get current patient profile
```

### Appointments
```
POST   /api/appointments/book              Book appointment (patient)
GET    /api/appointments/my               My appointments (patient)
PATCH  /api/appointments/:id/cancel       Cancel appointment (patient)
GET    /api/appointments/all              All appointments (admin)
PATCH  /api/appointments/:id/status       Update status (admin)
DELETE /api/appointments/:id              Delete appointment (admin)
```

### Doctors
```
GET    /api/doctors                List all doctors
GET    /api/doctors/available      Only available doctors
PATCH  /api/doctors/:name/toggle   Toggle availability (admin)
POST   /api/doctors                Add new doctor (admin)
```

### Status (Public)
```
GET    /api/status/:bookingId      Track by Booking ID
GET    /api/status/phone/:phone    Track by phone number
```

### Feedback
```
POST   /api/feedback               Submit feedback (patient)
GET    /api/feedback/public        Public reviews
GET    /api/feedback               All feedback (admin)
DELETE /api/feedback/:id           Delete feedback (admin)
```

### Messages
```
POST   /api/messages               Send contact message
GET    /api/messages               All messages (admin)
DELETE /api/messages/:id           Delete message (admin)
```

### Admin
```
GET    /api/admin/dashboard        Stats + recent appointments
GET    /api/admin/patients         All patients
DELETE /api/admin/patients/:id     Delete patient
GET    /api/admin/logs             Activity logs
```

---

## ✨ Features

- ✅ Patient registration & login with JWT
- ✅ Book appointments with payment (card / UPI / net banking / cash)
- ✅ Unique Booking ID for every appointment
- ✅ Real-time appointment status tracking
- ✅ Admin dashboard with live stats
- ✅ Doctor availability toggle
- ✅ Patient feedback & ratings
- ✅ Contact form saved to database
- ✅ Fully connected to MongoDB — no localStorage for data

---

## 📄 License

This project is for educational purposes.
