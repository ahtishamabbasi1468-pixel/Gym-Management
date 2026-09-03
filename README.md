# 🏋️ Gym Management System

A modern full-stack **Gym Management System** designed to simplify and automate the management of gym members, trainers, memberships, payments, workout plans, and daily gym operations.

The system provides separate functionality for administrators, trainers, and members, making it easier to manage gym activities through a centralized platform.

---

## 📌 Overview

The Gym Management System replaces traditional manual gym management processes with a centralized digital solution.

Administrators can manage members, trainers, memberships, payments, and gym records, while members can view their membership information, workout plans, and assigned trainers.

The system is designed with a clean and responsive interface and a scalable backend architecture.

---

## ✨ Features

### 👤 Member Features

* Member registration and login
* Secure authentication
* Member profile management
* View membership details
* View membership expiry date
* Membership status tracking
* View assigned trainer
* View workout plans
* View exercise details
* View payment history
* Track personal gym activities

---

### 🏋️ Membership Management

* Create membership plans
* Different membership durations
* Membership pricing management
* Assign memberships to members
* Membership activation
* Membership renewal
* Membership expiry tracking
* Active/inactive membership status
* Membership history

---

### 👨‍🏫 Trainer Management

* Trainer registration
* Trainer profile management
* View assigned members
* Assign trainers to members
* Create workout plans
* Assign exercises
* Update workout plans
* Monitor member progress

---

### 💳 Payment Management

* Record membership payments
* View payment history
* Track pending payments
* Payment status management
* Membership fee tracking
* Generate payment records

---

### 👨‍💼 Admin Features

* Admin dashboard
* Member management
* Trainer management
* Membership management
* Workout plan management
* Exercise management
* Payment management
* View active memberships
* View expired memberships
* Monitor gym statistics
* Manage system users

---

## 🛠️ Tech Stack

### Frontend

* React.js
* JavaScript
* HTML5
* CSS3
* React Router
* Vite
* REST API Integration

### Backend

* ASP.NET Core
* C#
* RESTful Web API
* Entity Framework Core

### Database

* SQL Server
* Relational Database

### Authentication & Security

* JWT Authentication
* Role-Based Authorization
* Password Hashing
* Protected API Endpoints

### Development Tools

* Visual Studio
* Visual Studio Code
* SQL Server Management Studio
* Postman
* Git
* GitHub

---

## 🏗️ System Architecture

```text
                 ┌──────────────────────┐
                 │        Member        │
                 └──────────┬───────────┘
                            │
                            ▼
                 ┌──────────────────────┐
                 │    React Frontend    │
                 │      Web App         │
                 └──────────┬───────────┘
                            │
                            │ REST API
                            ▼
                 ┌──────────────────────┐
                 │    ASP.NET Core      │
                 │      Web API         │
                 └──────────┬───────────┘
                            │
                            ▼
                 ┌──────────────────────┐
                 │      SQL Server      │
                 │       Database       │
                 └──────────────────────┘
```

---

## 🔄 Gym Management Workflow

```text
Member
  │
  ▼
Register / Login
  │
  ▼
Member Profile
  │
  ▼
Select Membership
  │
  ▼
Make Payment
  │
  ▼
Membership Activated
  │
  ▼
Trainer Assigned
  │
  ▼
Workout Plan Assigned
  │
  ▼
Exercise & Training
  │
  ▼
Progress Monitoring
```

---

## 👥 User Roles

The system supports multiple user roles.

### Admin

Can manage the complete gym management system.

```text
Admin
 ├── Members
 ├── Trainers
 ├── Memberships
 ├── Payments
 ├── Exercises
 └── Workout Plans
```

### Trainer

Can manage assigned members and workout plans.

```text
Trainer
 ├── Assigned Members
 ├── Workout Plans
 ├── Exercises
 └── Member Progress
```

### Member

Can manage and view personal gym information.

```text
Member
 ├── Profile
 ├── Membership
 ├── Payments
 ├── Trainer
 └── Workout Plan
```

---

## 🗂️ Project Structure

```text
GymManagementSystem/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── layouts/
│   │   ├── services/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── assets/
│   │   └── App.jsx
│   │
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── Controllers/
│   ├── Models/
│   ├── DTOs/
│   ├── Services/
│   ├── Repositories/
│   ├── Data/
│   ├── Middleware/
│   ├── Migrations/
│   └── Program.cs
│
├── database/
│   └── DatabaseSchema.sql
│
├── .gitignore
└── README.md
```

---

## 🗄️ Database Design

The system uses a relational database to store and manage gym-related information.

Main entities include:

```text
Users
  │
  ├── Admin
  ├── Trainers
  └── Members
         │
         ├── Memberships
         │
         ├── Payments
         │
         ├── Workout Plans
         │       │
         │       └── Exercises
         │
         └── Trainer Assignment
```

### Main Database Tables

```text
Users
Members
Trainers
MembershipPlans
Memberships
Payments
WorkoutPlans
Exercises
WorkoutExercises
TrainerAssignments
```

---

## 🔐 Authentication & Authorization

The application uses JWT-based authentication to secure user accounts and API resources.

```text
                    Login
                      │
                      ▼
               Validate User
                      │
                      ▼
                 JWT Token
                      │
          ┌───────────┼───────────┐
          ▼           ▼           ▼
        Admin       Trainer      Member
```

Role-based authorization ensures that each user can only access the features permitted for their role.

---

## 📡 API Structure

Example API endpoints:

### Authentication

```text
POST   /api/auth/register
POST   /api/auth/login
GET    /api/auth/profile
```

### Members

```text
GET    /api/members
GET    /api/members/{id}
POST   /api/members
PUT    /api/members/{id}
DELETE /api/members/{id}
```

### Trainers

```text
GET    /api/trainers
GET    /api/trainers/{id}
POST   /api/trainers
PUT    /api/trainers/{id}
DELETE /api/trainers/{id}
```

### Memberships

```text
GET    /api/memberships
POST   /api/memberships
PUT    /api/memberships/{id}
DELETE /api/memberships/{id}
```

### Payments

```text
GET    /api/payments
POST   /api/payments
GET    /api/payments/{id}
```

### Workout Plans

```text
GET    /api/workout-plans
POST   /api/workout-plans
PUT    /api/workout-plans/{id}
DELETE /api/workout-plans/{id}
```

---

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/gym-management-system.git
```

### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

### 3. Backend Setup

Open the backend project in Visual Studio.

Restore the required packages:

```bash
dotnet restore
```

Configure the SQL Server connection string inside:

```text
appsettings.json
```

If Entity Framework migrations are configured:

```bash
dotnet ef database update
```

Run the backend:

```bash
dotnet run
```

---

## 🔗 Frontend & Backend Communication

The React frontend communicates with the ASP.NET Core backend through REST APIs.

```text
React.js
   │
   │ HTTP / JSON
   ▼
ASP.NET Core Web API
   │
   │ Entity Framework Core
   ▼
SQL Server
```

This architecture keeps the frontend, business logic, and database layers separated and maintainable.

---

## 📱 Responsive Design

The web application is designed to work across:

* 💻 Desktop
* 💻 Laptop
* 📱 Mobile
* 📟 Tablet

The interface provides a clean and user-friendly experience for gym administrators, trainers, and members.

---

## 🛡️ Security

Security features include:

* JWT-based authentication
* Role-based authorization
* Protected API endpoints
* Password hashing
* Input validation
* Secure database access
* Restricted administrative operations
* Configuration-based sensitive information

---

## 📊 Dashboard

The admin dashboard can provide an overview of:

```text
┌─────────────────────────────────────┐
│          GYM DASHBOARD              │
├─────────────────────────────────────┤
│                                     │
│  👥 Total Members       500         │
│  🏋️ Active Trainers      20         │
│  💳 Active Memberships  350         │
│  💰 Monthly Revenue     ----        │
│                                     │
│  Expiring Memberships               │
│  Recent Payments                    │
│  Recent Members                     │
│                                     │
└─────────────────────────────────────┘
```

---

## 📸 Screenshots

Add screenshots of the application here:

```text
screenshots/
│
├── home.png
├── login.png
├── register.png
├── admin-dashboard.png
├── members.png
├── trainers.png
├── membership.png
├── payments.png
├── workout-plan.png
└── profile.png
```

Example:

```markdown
![Dashboard](screenshots/admin-dashboard.png)

![Members](screenshots/members.png)

![Membership](screenshots/membership.png)

![Workout Plan](screenshots/workout-plan.png)
```

---

## 🎯 Project Objectives

The main objectives of the Gym Management System are:

* Digitize gym management operations
* Reduce manual record keeping
* Simplify membership management
* Manage trainers and members efficiently
* Track membership payments
* Provide personalized workout plans
* Improve communication between trainers and members
* Implement secure authentication
* Provide role-based access
* Build a scalable full-stack application

---

## 🔮 Future Improvements

Potential future features include:

* Online payment gateway
* Attendance management
* QR-based member check-in
* Email/SMS notifications
* Diet and nutrition plans
* Progress charts
* Body measurement tracking
* Trainer scheduling
* Automated membership reminders
* Invoice generation
* Advanced analytics
* Cloud deployment

---

## 👨‍💻 Developer

**Ahtisham Razzaq**

Full-Stack Developer
React.js • JavaScript • ASP.NET Core • C# • SQL Server

### 🌐 Portfolio

[Portfolio](https://ahtishamrazzaq.vercel.app/)

### 💻 GitHub

[GitHub](https://github.com/ahtishamabbasi1468-pixel)

---

## 📄 License

This project is developed for educational and portfolio purposes.

---

⭐ **If you find this project useful, consider giving the repository a star!**
