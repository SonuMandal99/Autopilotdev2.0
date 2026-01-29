## Backend environment variables

Create `backend/.env` with:

```ini
NODE_ENV=development
PORT=5000

# API
API_PREFIX=/api
API_VERSION=v1

# Database
MONGODB_URI=mongodb://localhost:27017/autopilotdev

# Auth (required in production)
JWT_SECRET=change-me
SESSION_SECRET=change-me

# Dev convenience
# If true, requests without a Bearer token will run as a demo user.
DISABLE_AUTH=true

# Optional integrations
OPENAI_API_KEY=
GITHUB_TOKEN=

# CORS
ALLOWED_ORIGINS=http://localhost:5173,http://localhost:3000
```

