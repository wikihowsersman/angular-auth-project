
# Angular 19 Auth Project (module-based)

## Setup
1. Ensure Node >=20 (you have switched using nvm).
2. Install dependencies:
   npm install
3. Run the app:
   ng serve --open
4. Login with any email and password 'password'.

This is a minimal demo with:
- Login (mock /api/login)
- Auth via cookies (ngx-cookie-service)
- Dashboard showing user email
- Lazy-loaded Items module using @ngrx/component-store
- Angular Material UI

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

```bash
npm install
