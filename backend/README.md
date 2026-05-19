# Backend — Auth service

Simple Node/Express MVC-style auth service for local development.

Quick start

```bash
cd backend
npm install
npm run dev    # requires nodemon (installed globally or add as devDependency)
```

Environment
- `JWT_SECRET` - secret for signing tokens (default in code if not set).
- `PORT` - server port (default 4000).

Endpoints
- `POST /api/auth/register` { name, email, password }
- `POST /api/auth/login` { email, password }

Notes
- This implementation uses an in-memory user store for simplicity. Replace `models/userModel.js` with a real DB for production.
