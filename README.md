# Angular Auth Demo

A minimal Angular application demonstrating mock authentication, cookie-based auth, lazy loading, and Angular Material UI.

---

## 🚀 Features

- 🔐 Mock login endpoint (`/api/login`)
- 🍪 Cookie-based authentication using `ngx-cookie-service`
- 📄 Dashboard displaying logged-in user email
- 📦 Lazy-loaded `Items` module using `@ngrx/component-store`
- 🎨 Responsive UI with Angular Material

---

## 🛠️ Setup Instructions

### ✅ Prerequisites

- Node.js **v20 or higher** (use `nvm` or `nvm-windows` to switch versions)

### 📦 Install Dependencies
Angular CLI v19.2.19 (you can install it globally with npm install -g @angular/cli@19.2.19)
npm install
Run the Application
ng serve --open
The app will open at http://localhost:4200

Login Details

Email: any email
Password: password

Example:
Email: test@example.com
Password: password

Project Structure
src/
├── app/
│   ├── auth/           → Login and auth logic
│   ├── dashboard/      → Protected dashboard
│   ├── items/          → Lazy-loaded module with ComponentStore
│   ├── core/           → Core services (auth guard, interceptors)
│   └── app.module.ts   → Root module
├── assets/
└── environments/


