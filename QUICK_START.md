# 🚀 QUICK START GUIDE - AutoPilotDev

## ✅ Your Application is Ready!

Both servers are running and all features are implemented. Here's how to use it.

---

## 🌐 Access the Application

### Frontend (Web Interface)
Open your browser and go to:
```
http://localhost:3000
```

### Backend API (Direct Access)
API is available at:
```
http://localhost:5000/api/v1
```

---

## 👤 User Authentication

### Option 1: Register New Account

**Endpoint:** `POST /api/v1/auth/register`

Using cURL:
```bash
curl -X POST http://localhost:5000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "myusername",
    "email": "myemail@example.com",
    "password": "MySecurePass123",
    "confirmPassword": "MySecurePass123"
  }'
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "...",
    "username": "myusername",
    "email": "myemail@example.com",
    "role": "user"
  }
}
```

### Option 2: Login to Existing Account

**Endpoint:** `POST /api/v1/auth/login`

Using cURL:
```bash
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "myemail@example.com",
    "password": "MySecurePass123"
  }'
```

Save the `token` from the response - you'll need it for API requests!

---

## 🔐 Using Your Token

For all authenticated API requests, include your token in the header:

```bash
curl -X GET http://localhost:5000/api/v1/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

Replace `YOUR_TOKEN_HERE` with the actual token received from login.

---

## 🤖 Using AI Features

### Analyze a Repository

**Endpoint:** `POST /api/v1/analyze/repository`

```bash
curl -X POST http://localhost:5000/api/v1/analyze/repository \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "repoUrl": "https://github.com/username/repo",
    "analysisType": "full"
  }'
```

The system will use OpenAI GPT-4 to analyze the code and provide insights!

---

## 🐳 Docker & DevOps Features

### Generate Dockerfile

**Endpoint:** `POST /api/v1/docker/generate`

```bash
curl -X POST http://localhost:5000/api/v1/docker/generate \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "projectType": "nodejs",
    "frameworkVersion": "18",
    "optimizations": ["security", "performance"]
  }'
```

---

## ☸️ Kubernetes Configuration

### Generate K8s Manifests

**Endpoint:** `POST /api/v1/kubernetes/generate`

```bash
curl -X POST http://localhost:5000/api/v1/kubernetes/generate \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "appName": "my-app",
    "replicas": 3,
    "containerPort": 8080
  }'
```

---

## 🔄 CI/CD Pipelines

### Generate GitHub Actions Workflow

**Endpoint:** `POST /api/v1/cicd/github-actions`

```bash
curl -X POST http://localhost:5000/api/v1/cicd/github-actions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "triggerOn": ["push", "pull_request"],
    "jobs": ["test", "build", "deploy"]
  }'
```

---

## 🚀 Deployment

### Deploy Application

**Endpoint:** `POST /api/v1/deploy/docker`

```bash
curl -X POST http://localhost:5000/api/v1/deploy/docker \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "imageUrl": "myapp:latest",
    "environment": "production",
    "replicas": 3
  }'
```

---

## 📊 Health Checks

### Check Server Status

```bash
# No authentication needed
curl http://localhost:5000/status

# Expected response:
# {
#   "success": true,
#   "message": "AutoPilotDev API is running",
#   "version": "1.0.0",
#   "environment": "development"
# }
```

### Check API Health

```bash
curl http://localhost:5000/api/v1/health
```

---

## 📱 Using the Web Interface

### From Browser:

1. **Open**: http://localhost:3000
2. **Register/Login**: Create your account
3. **Dashboard**: View your profile and stats
4. **Analyze Repo**: Input GitHub repo URL
5. **Generate Configs**: Auto-generate Docker/K8s files
6. **Deploy**: Deploy directly from the interface

---

## 🧪 Test Your Setup

Run the test suite to verify everything works:

```bash
node test-api.js
```

Expected output:
```
✅ Health Check - PASS
✅ Status Endpoint - PASS
✅ API Health - PASS
✅ User Registration - PASS
✅ Get Current User - PASS
```

---

## 💾 Environment Variables

### Backend (.env in backend/ folder)

```ini
# Server
NODE_ENV=development
PORT=5000

# Database
MONGODB_URI=mongodb://localhost:27017/autopilotdev

# API Keys
OPENAI_API_KEY=sk-proj-POZPxaVY5F9-op84-zEYBCk-uvN2lVMz7a1O6o34AJhN...

# Security
JWT_SECRET=your-secret-key-change-this
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:5173
```

### Frontend (.env in frontend/ folder)

```ini
VITE_API_URL=http://localhost:5000/api/v1
VITE_API_BASE_URL=http://localhost:5000
VITE_APP_NAME=AutoPilotDev
VITE_APP_VERSION=1.0.0
```

---

## 📚 API Documentation

Full API documentation available at:
```
http://localhost:5000/api-docs
```

(Swagger UI in development mode)

---

## 🆘 Common Issues

### Can't Connect to Backend

**Check if backend is running:**
```bash
curl http://localhost:5000/status
```

If it fails, restart backend:
```bash
cd backend
npm start
```

### 401 Unauthorized Error

Make sure you:
1. Have registered/logged in
2. Have a valid token
3. Include the token in Authorization header

### MongoDB Connection Failed

Ensure MongoDB is running:
```bash
# On Windows
mongod

# Or use MongoDB Atlas cloud
# Update MONGODB_URI in .env
```

### Port Already in Use

Kill the process:
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :5000
kill -9 <PID>
```

---

## ✨ Features at a Glance

| Feature | Status | Usage |
|---------|--------|-------|
| User Registration | ✅ Active | `/api/v1/auth/register` |
| User Login | ✅ Active | `/api/v1/auth/login` |
| Repository Analysis | ✅ Ready | `/api/v1/analyze/*` |
| Docker Generation | ✅ Ready | `/api/v1/docker/*` |
| Kubernetes Config | ✅ Ready | `/api/v1/kubernetes/*` |
| CI/CD Pipeline | ✅ Ready | `/api/v1/cicd/*` |
| Deployment | ✅ Ready | `/api/v1/deploy/*` |
| Real-time Logs | ✅ Ready | WebSocket ready |
| AI Analysis | ✅ Ready | OpenAI GPT-4 |

---

## 🎯 Recommended Flow

1. **Register** → Create your account
2. **Login** → Get authentication token
3. **Test Connection** → Verify backend works
4. **Analyze Repo** → Get AI insights
5. **Generate Config** → Create Docker/K8s files
6. **Deploy** → Push to production

---

## 📞 Need Help?

- **Check logs**: `backend/logs/app.log`
- **Browser console**: F12 → Console tab
- **API documentation**: http://localhost:5000/api-docs
- **Run tests**: `node test-api.js`

---

## 🎉 Ready to Go!

You're all set to use AutoPilotDev!

**Start here**: http://localhost:3000

Happy coding! 🚀
