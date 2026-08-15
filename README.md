# Doctor Kishan – Rural Healthcare Platform 🩺🌾

**Doctor Kishan** is an accessible, rural-first full-stack healthcare assistance platform created for villagers and citizens in small towns across India. It addresses low digital literacy, limited internet connectivity, difficulty reading dense text, and limited access to healthcare facilities.

---

## 🌟 Key Features

1. **Accessibility-First Design**: Large touch-friendly buttons (52px+), dual icon + text labels, high-contrast healthcare styling, minimal text clutter, and instant mobile bottom navigation.
2. **Multi-Language Support (i18n)**: Instant switching between **English**, **Kannada (ಕನ್ನಡ)**, and **Hindi (हिंदी)**.
3. **Find Nearby Healthcare**: Locator for Hospitals, Clinics, Pharmacies, Jan Aushadhi generic shops, Government Health Centers (PHC/CHC), and Diagnostic Labs. Filter by location, village, district, pincode, and browser geolocation.
4. **Transparent Symptom Checker**: Visual "How are you feeling?" symptom selector with rule-based guidance engine categorizing risk into `EMERGENCY`, `DOCTOR_VISIT`, or `SELF_CARE`.
5. **Emergency 1-Tap Help**: Highly visible 24x7 emergency page with instant 1-tap call for **108 Ambulance**, **104 Health Helpline**, **102 Janani Shishu Vehicle**, and red warning signs checklist.
6. **Rural Health Information**: Easy-to-read health guides covering Maternal & Child Care, Fever remedies, Snakebite First Aid, Diarrhea ORS treatment, Hygiene, BP, and Diabetes.
7. **Role-Based Portals**:
   - **Patient/Citizen**: Search facilities, symptom checks, save history, emergency help.
   - **Healthcare Provider**: Register/login, manage facility profile, services, and operating hours.
   - **Admin**: Dashboard stats, facility verification queue, user management.
8. **Medical Safety & Disclaimers**: Prominently communicates that Doctor Kishan provides guidance and navigation assistance, and does NOT replace a qualified doctor or provide a medical diagnosis.

---

## 🏗️ Technology Stack

- **Frontend**: React.js, Vite, Tailwind CSS, React Router, Axios, Lucide React icons.
- **Backend**: Python 3.10+, Django 5.0, Django REST Framework, SimpleJWT (JWT Auth), PyMySQL / MySQL Connector, drf-spectacular (OpenAPI/Swagger).
- **Database**: MySQL (Primary Database) / SQLite fallback for instant local evaluation.

---

## 📁 Directory Structure

```text
doctor-kishan/
├── backend/
│   ├── manage.py
│   ├── config/             # Django settings, URLs, WSGI, ASGI, PyMySQL init
│   ├── users/              # Custom User model, Auth APIs, Admin stats
│   ├── facilities/         # HealthcareFacility model, search APIs, provider CRUD
│   ├── symptoms/           # Symptoms, Rule-based Evaluator engine, History APIs
│   ├── emergency/          # Emergency contacts & helplines
│   ├── health_info/        # Rural health articles & categories
│   ├── requirements.txt
│   ├── .env.example
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── components/     # Navbar, Footer, Button, Card, Modal, SymptomCard, etc.
│   │   ├── context/        # AuthContext, LanguageContext
│   │   ├── hooks/          # useAuth, useLanguage, useGeolocation
│   │   ├── layouts/        # MainLayout
│   │   ├── pages/          # All 16+ pages (Home, SymptomChecker, FindHealthcare, etc.)
│   │   ├── services/       # Axios DRF API client modules
│   │   ├── utils/          # English, Kannada, Hindi translations
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── .env
└── README.md
```

---

## 🛠️ Step-by-Step Local Setup Instructions (Windows / Linux / macOS)

### 1. Prerequisites
- Python 3.10+
- Node.js v18+ and npm
- MySQL Server 8.0+ (Optional for local SQLite run, required for MySQL production setup)

---

### 2. MySQL Database Setup

1. Open MySQL Command Line or MySQL Workbench and run:
```sql
CREATE DATABASE doctor_kishan_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

2. Update `backend/.env` with your MySQL credentials:
```env
DB_ENGINE=mysql
DB_NAME=doctor_kishan_db
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_HOST=localhost
DB_PORT=3306
```

> **Note**: If `DB_ENGINE=sqlite` is set in `backend/.env`, Django will run smoothly on SQLite out-of-the-box for quick testing without requiring a running MySQL service!

---

### 3. Backend Setup & Run

1. Open Terminal in `doctor-kishan/backend`:
```powershell
cd doctor-kishan\backend
```

2. Create virtual environment and install dependencies:
```powershell
python -m venv venv
.\venv\Scripts\activate
pip install -r requirements.txt
```

3. Run migrations and seed sample database:
```powershell
python manage.py makemigrations
python manage.py migrate
python manage.py seed_data
```

4. Run backend tests:
```powershell
python manage.py test users
```

5. Start Django REST API server (Port 8000):
```powershell
python manage.py runserver
```

---

### 4. Frontend Setup & Run

1. Open a second Terminal in `doctor-kishan/frontend`:
```powershell
cd doctor-kishan\frontend
npm install
npm run dev
```

2. Open browser at `http://localhost:5173`.

---

## 🔑 Pre-seeded Demo Accounts

| Role | Email / Username | Password | Access Rights |
| :--- | :--- | :--- | :--- |
| **Admin** | `admin@dokishan.com` | `Admin@123456` | Custom Admin Dashboard, Facility Verification Queue |
| **Provider** | `provider@dokishan.com` | `Provider@123456` | Provider Portal, Facility Profile Management |
| **Patient** | `patient@dokishan.com` | `Patient@123456` | Symptom Checker, History, Facility Search |

---

## 📖 Interactive API Documentation

With the backend server running (`http://127.0.0.1:8000`), access interactive Swagger API documentation at:
- **Swagger UI**: [http://127.0.0.1:8000/api/docs/](http://127.0.0.1:8000/api/docs/)
- **OpenAPI Schema**: [http://127.0.0.1:8000/api/schema/](http://127.0.0.1:8000/api/schema/)

### Important API Endpoints
- `POST /api/auth/register/` - Register new user
- `POST /api/auth/login/` - Login & receive JWT access/refresh tokens
- `GET /api/facilities/` - Search & filter healthcare facilities
- `GET /api/symptoms/` - List common symptoms
- `POST /api/symptoms/evaluate/` - Evaluate symptoms & return rule-based guidance
- `GET /api/symptoms/history/` - Get user symptom check history
- `GET /api/emergency/contacts/` - List verified emergency helplines
- `GET /api/health-info/` - List health articles
- `POST /api/facilities/provider/` - Healthcare provider facility profile submission
- `GET /api/auth/admin/dashboard/` - Admin summary metrics & pending verification queue

---

## ⚠️ Medical Safety Disclaimer

> **Doctor Kishan** provides general health information and healthcare navigation assistance. It does NOT provide a medical diagnosis or replace a qualified doctor. If you or a family member experience severe or emergency symptoms, seek immediate professional medical care or call **108 Emergency Ambulance** immediately.
