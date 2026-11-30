# CampusFind – Campus Lost and Found Portal

A web-based Campus Lost and Found Portal that helps students report lost or found belongings, search for items, submit claims, and track their recovery status.

## 🌐 Live Project

- **Live Website (Render):** https://lostandfound-9rgi.onrender.com
- **GitHub Repository:** https://github.com/jeswanthreddyy-29-lab/lostandfound
- **GitHub Pages:** https://jeswanthreddyy-29-lab.github.io/lostandfound/

## 📌 Project Overview

CampusFind is designed to simplify the process of finding lost belongings within a college campus. Students can report lost or found items, browse available listings, and submit claims to recover their belongings.

Administrators can manage reported items and review submitted claims.

## ✨ Features

### Student Features
- Student registration and login
- Report lost and found items
- Browse and search reported items
- Submit claims for found items
- View personal dashboard
- Track reported items
- View submitted claims and their status
- Secure logout

### Admin Features
- Admin login
- View reported items
- Manage claims
- Approve or reject claims
- Monitor item recovery status

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Webpage structure |
| CSS3 | Styling and layout |
| JavaScript ES6+ | Frontend functionality |
| Node.js | Backend runtime |
| Express.js | Backend framework |
| MongoDB Atlas | Database |
| Mongoose | Database modelling |
| JWT | Authentication |
| Postman | API testing |
| Git & GitHub | Version control |
| Render | Backend deployment |
| GitHub Pages | Static frontend hosting |

## 📂 Project Structure

```text
lostandfound/
│
├── frontend/
│   ├── index.html
│   ├── login.html
│   ├── register.html
│   ├── dashboard.html
│   ├── admin.html
│   ├── report.html
│   ├── style.css
│   └── JavaScript files
│
├── docs/
│   └── GitHub Pages frontend files
│
├── middleware/
├── models/
├── routes/
│
├── server.js
├── createAdmin.js
├── package.json
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/jeswanthreddyy-29-lab/lostandfound.git
```

### 2. Navigate to the backend folder

```bash
cd lostandfound
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the project root.

Add your own configuration:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
ADMIN_EMAIL=your_admin_email
ADMIN_PASSWORD=your_admin_password
```

Never upload your `.env` file or share your database credentials.

### 5. Start the server

```bash
npm run dev
```

Or:

```bash
npm start
```

### 6. Open the application

```text
http://localhost:5000
```

## 🗄️ Database

The application uses MongoDB Atlas to store:
- Student account details
- Lost and found item information
- Claim details
- Item recovery status

## 🔐 Authentication

JSON Web Tokens (JWT) are used for authentication and protected routes. Role-based access distinguishes student and administrator functionality.

## 🚀 Deployment

- Backend and full application: Render
- Static frontend: GitHub Pages
- Database: MongoDB Atlas

## 🎯 Project Objective

The main objective of CampusFind is to provide a simple, reliable and user-friendly platform for managing lost and found belongings within a college campus.

---

**Developed as an Individual Academic Project**

**Course:** Web Technology and Internet Programming  
**Program:** B.Tech – Computer Science  
**Institution:** SAI University  
**Academic Year:** 2026–2027