# 🚀 AutoPilotDev - AI-Powered DevOps Automation Platform

## 📖 Project Overview

**AutoPilotDev** is a comprehensive, browser-based AI-powered DevOps automation platform that revolutionizes how development teams manage infrastructure, deployment pipelines, and software delivery. It combines artificial intelligence with industry-standard DevOps practices to automate complex workflows and reduce manual intervention.

### What Problems Does AutoPilotDev Solve?

1. **Manual Infrastructure Setup** → Automated container and Kubernetes configuration generation
2. **Complex CI/CD Configuration** → Intelligent pipeline generation with best practices
3. **Repository Analysis** → AI-driven code quality and architecture insights
4. **Deployment Complexity** → One-click deployment to multiple cloud providers
5. **DevOps Knowledge Gap** → AI assistance for teams without dedicated DevOps engineers

### Core Capabilities

- 🤖 **AI-Powered Code Analysis** - Intelligent repository scanning and recommendations
- 🐳 **Container Automation** - Auto-generate optimized Docker configurations
- ☸️ **Kubernetes Excellence** - Production-ready K8s manifests generation
- 🔄 **CI/CD Intelligence** - Smart pipeline creation for major platforms
- ☁️ **Multi-Cloud Support** - Deploy to AWS, Azure, GCP seamlessly
- 📊 **Real-Time Monitoring** - Live deployment tracking and log analysis

---

## ✨ Complete Feature Set

### 🤖 AI-Powered Features

#### Repository Analysis
- **Smart Code Scanning**: Analyze GitHub repositories to understand architecture and patterns
- **AI Insights**: Get AI-generated recommendations for improvements
- **Code Quality Assessment**: Identify issues and optimization opportunities
- **Tech Stack Detection**: Automatically detect languages, frameworks, and dependencies
- **Architecture Analysis**: Understand project structure and design patterns

#### Code Generation
- **Intelligent Templates**: Generate code based on project context
- **Refactoring Suggestions**: AI-assisted code optimization recommendations
- **Configuration Generation**: Auto-create configuration files with best practices
- **Documentation Creation**: Auto-generate documentation from codebase

#### Smart Recommendations
- **Performance Optimization**: Get suggestions to improve application performance
- **Security Hardening**: AI-driven security improvement recommendations
- **Scalability Advice**: Learn how to scale your application
- **Best Practices**: Follow industry standards and patterns

---

### 🐳 Container & Docker Automation

#### Dockerfile Generation
- **Multi-Stage Builds**: Generate optimized multi-stage Dockerfiles
- **Language-Specific**: Support for Node.js, Python, Java, Go, C#, and more
- **Production Ready**: Security hardened, minimal size configurations
- **Custom Optimization**: Fine-tune based on your specific needs

#### Docker Compose Management
- **Local Development Setup**: Generate development environment configurations
- **Service Orchestration**: Define multiple services and their relationships
- **Volume Management**: Configure persistent storage and data sharing
- **Network Configuration**: Set up communication between containers

#### Image Management
- **Registry Integration**: Connect to Docker Hub, ECR, GCR, ACR
- **Image Tagging**: Organize and version container images
- **Image Scanning**: Security vulnerability scanning for images
- **Publish Automation**: Push images to your registry automatically

---

### ☸️ Kubernetes Orchestration

#### Manifest Generation
- **Deployment Configs**: Generate production-ready deployment manifests
- **Service Configuration**: Create ClusterIP, NodePort, LoadBalancer services
- **ConfigMap & Secrets**: Manage application configuration and sensitive data
- **StatefulSet Support**: Configure stateful applications properly

#### Infrastructure Templates
- **Ingress Configuration**: Set up routing and load balancing
- **Persistent Volumes**: Configure storage for stateful workloads
- **RBAC Configuration**: Set up role-based access control
- **Network Policies**: Define network segmentation and security

#### Deployment Management
- **Blue-Green Deployments**: Zero-downtime deployment strategies
- **Rolling Updates**: Gradual rollout of new versions
- **Health Checks**: Configure liveness and readiness probes
- **Auto-Scaling**: Set up Horizontal Pod Autoscaler (HPA)

---

### 🔄 CI/CD Pipeline Automation

#### GitHub Actions
- **Workflow Generation**: Create automated CI/CD workflows
- **Build Pipelines**: Automated building and testing
- **Deployment Jobs**: Automated deployment to various targets
- **Security Scanning**: Integrated security checks and code analysis

#### GitLab CI
- **Pipeline Configuration**: Generate `.gitlab-ci.yml` files
- **Stage Management**: Define build, test, and deploy stages
- **Artifact Management**: Configure artifact storage and retention
- **Deployment Environments**: Set up multiple deployment targets

#### Jenkins Support
- **Jenkinsfile Generation**: Create automated pipeline definitions
- **Groovy Scripts**: Generate Jenkins pipeline scripts
- **Job Configuration**: Define build parameters and triggers
- **Plugin Integration**: Integrate with popular Jenkins plugins

#### Pipeline Features
- **Automated Testing**: Run tests on every commit
- **Code Quality Checks**: Integrated linting and analysis
- **Container Registry**: Push to registries automatically
- **Slack Notifications**: Get alerts for build status
- **Multi-Environment Deployment**: Deploy to staging, production, etc.

---

### 🚀 Deployment Management

#### Multi-Environment Deployment
- **Docker Deployment**: Deploy containers to Docker hosts
- **Kubernetes Deployment**: Deploy to K8s clusters
- **Cloud Deployment**: Direct deployment to AWS, Azure, GCP
- **Environment Management**: Manage dev, staging, and production environments

#### Deployment Features
- **One-Click Deploy**: Simplified deployment process
- **Health Checks**: Monitor deployment status
- **Rollback Support**: Revert to previous versions quickly
- **Deployment History**: Track all deployments and changes

#### Monitoring & Logging
- **Real-Time Logs**: Stream logs from deployed applications
- **Log Filtering**: Search and filter logs by level, service, or keyword
- **Metrics Dashboard**: View deployment metrics and performance
- **Alerts**: Get notified of issues and errors

---

### 🔧 Developer Tools & Utilities

#### Code Viewer
- **Syntax Highlighting**: Beautiful code display with language support
- **File Navigation**: Browse repository structure easily
- **Line Numbers**: Reference specific code lines
- **Search Functionality**: Find code and patterns quickly
- **In-Editor Preview**: View code without leaving the platform

#### Logs Viewer
- **Real-Time Streaming**: Watch logs as they happen
- **Advanced Filtering**: Filter by level (error, warning, info, debug)
- **Search & Regex**: Find specific log entries
- **Export Logs**: Download logs for analysis
- **Timestamp Filtering**: View logs from specific time ranges

#### Configuration File Generator
- **Template Library**: Pre-built templates for common configurations
- **Environment-Specific**: Generate configs for different environments
- **Validation**: Check configuration syntax before deployment
- **Export Options**: Download or deploy directly

---

## 🛠️ Installation & Setup Guide

### Prerequisites
- **Node.js** (v14 or higher)
- **MongoDB** (v4.0 or higher - local or remote)
- **Git** (for repository cloning)
- **npm** or **yarn** (package managers)
- (Optional) **Docker** for containerized deployment

### Step 1: Clone Repository
```bash
git clone <repository-url>
cd Autopilotdev111
```

### Step 2: Backend Setup

Navigate to backend directory:
```bash
cd backend
npm install
```

Create `.env` file with required configuration:
```ini
# Server
NODE_ENV=development
PORT=5000

# Database
MONGODB_URI=mongodb://localhost:27017/autopilotdev
DB_NAME=autopilotdev

# API
API_PREFIX=/api
API_VERSION=v1

# Authentication
JWT_SECRET=your-secret-key-change-in-production
SESSION_SECRET=session-secret-change-in-production
TOKEN_EXPIRY=24h

# CORS - Allow Frontend
ALLOWED_ORIGINS=http://localhost:5173,http://localhost:3000

# Optional Integrations
OPENAI_API_KEY=sk-your-key-here
GITHUB_TOKEN=ghp_your-token-here
```

Start the backend:
```bash
npm start
# Backend runs on http://localhost:5000
```

### Step 3: Frontend Setup

Open new terminal and navigate to frontend:
```bash
cd frontend
npm install
```

Frontend `.env` is already configured:
```ini
VITE_API_URL=http://localhost:5000/api/v1
VITE_API_BASE_URL=http://localhost:5000
VITE_APP_NAME=AutoPilotDev
VITE_APP_VERSION=1.0.0
```

Start frontend development server:
```bash
npm run dev
# Frontend runs on http://localhost:5173
```

### Step 4: Verify Connection

1. Open browser → `http://localhost:5173`
2. Navigate to **Dashboard**
3. Click **"Test Backend Connection"** button
4. Should see ✅ **Backend connection successful!**

---

## 🔗 How Frontend & Backend Connect

### Architecture Overview
```
┌─────────────────────────────────────────┐
│  Browser Client (http://localhost:5173) │
│  ├─ React Frontend                      │
│  └─ Axios API Client                    │
└──────────────────┬──────────────────────┘
                   │
         HTTP Requests (CORS enabled)
         /api/v1/analyze/*
         /api/v1/docker/*
         /api/v1/kubernetes/*
                   │
                   ▼
┌─────────────────────────────────────────┐
│  Express Server (http://localhost:5000) │
│  ├─ CORS Middleware                     │
│  ├─ Authentication                      │
│  ├─ Route Handlers                      │
│  └─ Business Logic Services             │
└──────────────────┬──────────────────────┘
                   │
                   ▼
┌─────────────────────────────────────────┐
│  MongoDB Database                       │
│  ├─ Users Collection                    │
│  ├─ Deployments Collection              │
│  ├─ Analyses Collection                 │
│  └─ Files Collection                    │
└─────────────────────────────────────────┘
```

### Communication Ports
- **Frontend**: Port 5173 (Vite development server)
- **Backend API**: Port 5000 (Express.js)
- **Database**: Port 27017 (MongoDB)

---

## 📚 API Endpoints

### Health & Status Checks
```
GET /status                 → Server status check
GET /health                 → Health check
GET /api/v1/health         → API health check
```

### Analysis Endpoints
```
POST /api/v1/analyze/repository      → Analyze GitHub repo
GET  /api/v1/analyze/history         → Get analysis history
POST /api/v1/analyze/file            → Analyze uploaded file
```

### Docker Endpoints
```
POST /api/v1/docker/generate         → Generate Dockerfile
POST /api/v1/docker/compose          → Generate docker-compose
GET  /api/v1/docker/images           → List Docker images
POST /api/v1/docker/build            → Build Docker image
```

### Kubernetes Endpoints
```
POST /api/v1/kubernetes/generate     → Generate K8s manifests
POST /api/v1/kubernetes/deploy       → Deploy to K8s cluster
GET  /api/v1/kubernetes/deployments  → List deployments
DELETE /api/v1/kubernetes/deployment → Remove deployment
```

### CI/CD Endpoints
```
POST /api/v1/cicd/github-actions     → Generate GitHub Actions
POST /api/v1/cicd/gitlab-ci          → Generate GitLab CI
POST /api/v1/cicd/jenkins            → Generate Jenkinsfile
GET  /api/v1/cicd/pipelines          → List CI/CD pipelines
```

### Deployment Endpoints
```
POST /api/v1/deploy/docker           → Deploy to Docker
POST /api/v1/deploy/kubernetes       → Deploy to Kubernetes
POST /api/v1/deploy/cloud            → Deploy to Cloud
GET  /api/v1/deploy/deployments      → List deployments
GET  /api/v1/deploy/logs             → Stream deployment logs
```

---

## 📁 Project Structure

```
Autopilotdev111/
│
├── backend/                    # Express.js API Server
│   ├── src/
│   │   ├── app.js             # Express app setup
│   │   ├── server.js          # Server startup
│   │   ├── config/
│   │   │   ├── appConfig.js   # Configuration management
│   │   │   └── openaiConfig.js
│   │   ├── controllers/       # Route handlers
│   │   │   ├── analyzeController.js
│   │   │   ├── dockerController.js
│   │   │   ├── k8sController.js
│   │   │   ├── cicdController.js
│   │   │   └── deployController.js
│   │   ├── routes/           # API route definitions
│   │   ├── models/           # Database schemas
│   │   │   ├── User.js
│   │   │   ├── Analysis.js
│   │   │   ├── Deployment.js
│   │   │   └── File.js
│   │   ├── services/         # Business logic
│   │   │   ├── analyzeService.js
│   │   │   ├── dockerService.js
│   │   │   ├── k8sService.js
│   │   │   ├── cicdService.js
│   │   │   ├── deployService.js
│   │   │   ├── githubService.js
│   │   │   └── ai/
│   │   │       └── openaiService.js
│   │   ├── middleware/       # Express middleware
│   │   ├── utils/           # Utility functions
│   │   └── scripts/         # Database scripts
│   ├── logs/                # Application logs
│   ├── uploads/             # Uploaded files
│   ├── docs/                # API documentation
│   ├── .env                 # Environment variables
│   └── package.json
│
├── frontend/               # React + Vite Frontend
│   ├── src/
│   │   ├── App.jsx
│   │   ├── index.jsx
│   │   ├── pages/          # Page components
│   │   │   ├── Dashboard.jsx
│   │   │   ├── AnalyzeRepo.jsx
│   │   │   ├── DeployApp.jsx
│   │   │   └── Settings.jsx
│   │   ├── components/     # Reusable components
│   │   │   ├── Navbar.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   ├── CodeViewer.jsx
│   │   │   ├── LogsViewer.jsx
│   │   │   └── RepoInputBox.jsx
│   │   ├── services/       # API services
│   │   │   ├── api.js      # Axios configuration
│   │   │   └── agentAPI.js
│   │   └── styles/         # CSS and Tailwind
│   ├── public/             # Static assets
│   ├── .env                # Environment variables
│   ├── vite.config.mjs
│   ├── tailwind.config.js
│   └── package.json
│
├── devops/                 # DevOps Configuration
│   ├── docker/
│   │   ├── Dockerfile
│   │   ├── Dockerfile.frontend
│   │   └── docker-compose.yml
│   ├── k8s/               # Kubernetes manifests
│   │   ├── deployment.yaml
│   │   ├── service.yaml
│   │   └── ingress.yaml
│   ├── cicd/              # CI/CD pipelines
│   │   └── github-actions.yml
│   └── registry/          # Registry configs
│
├── docs/                   # Documentation
├── scripts/                # Utility scripts
├── README.md              # This file
└── package.json           # Root package
```

---

## 🧪 Testing the Application

### Test Backend Connection
```bash
# Windows PowerShell
Invoke-WebRequest http://localhost:5000/status

# Mac/Linux
curl http://localhost:5000/status
```

### Expected Response
```json
{
  "success": true,
  "message": "AutoPilotDev API is running",
  "timestamp": "2026-01-29T10:00:00.000Z",
  "version": "1.0.0",
  "environment": "development"
}
```

### Test from Dashboard
1. Open http://localhost:5173
2. Go to Dashboard page
3. Click "Test Backend Connection" button
4. Should see ✅ success message

---

## 🐛 Troubleshooting

### Backend Issues

**Backend won't start**
- Check if port 5000 is available: `netstat -ano | findstr :5000`
- Verify MongoDB is running
- Check `.env` file exists and is configured

**Module not found**
```bash
cd backend
rm -rf node_modules package-lock.json
npm install
```

**Database connection error**
- Ensure MongoDB service is running
- Check MONGODB_URI in `.env`
- Verify connection string format

### Frontend Issues

**Cannot connect to backend**
- Verify backend is running on port 5000
- Check VITE_API_URL in `.env`
- Ensure ALLOWED_ORIGINS in backend/.env includes `http://localhost:5173`

**Port 5173 already in use**
- Kill process: `lsof -ti:5173 | xargs kill -9` (Mac/Linux)
- Or: `netstat -ano | findstr :5173` (Windows)

**Build errors**
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### CORS Errors

If you see CORS errors in console:
1. Verify backend `.env` has correct ALLOWED_ORIGINS
2. Check frontend `.env` API_URL matches backend port
3. Restart backend server after changing `.env`

---

## 🔐 Security Best Practices

### Development
✅ Use provided defaults with `DISABLE_AUTH=true` for testing

### Production
- [ ] Change JWT_SECRET to a strong value
- [ ] Change SESSION_SECRET
- [ ] Set NODE_ENV=production
- [ ] Use HTTPS/SSL certificates
- [ ] Enable proper authentication
- [ ] Implement rate limiting
- [ ] Use environment variables for all secrets
- [ ] Add input validation and sanitization
- [ ] Enable CORS selectively
- [ ] Use CSRF tokens

---

## 📊 Technology Stack

### Frontend
- **Framework**: React 18
- **Build Tool**: Vite 5
- **Styling**: Tailwind CSS 3
- **Routing**: React Router DOM v6
- **Icons**: React Icons
- **HTTP Client**: Axios
- **Notifications**: React Toastify

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB
- **Authentication**: JWT
- **AI Integration**: OpenAI API
- **VCS Integration**: GitHub API
- **DevOps Tools**: Docker, Kubernetes

### DevOps
- **Containerization**: Docker
- **Orchestration**: Kubernetes
- **CI/CD**: GitHub Actions, GitLab CI
- **Cloud**: AWS, Azure, GCP

---

## 🚀 Running Full Stack

### Option 1: Development (Separate Terminals)
```bash
# Terminal 1
cd backend && npm start

# Terminal 2
cd frontend && npm run dev
```

### Option 2: Docker
```bash
docker-compose -f devops/docker/docker-compose.yml up -d
```

### Option 3: Production Build
```bash
# Build frontend
cd frontend && npm run build

# Run backend
cd backend && NODE_ENV=production npm start
```

---

## 📝 Environment Variables

### Backend .env
```ini
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/autopilotdev
JWT_SECRET=your-secret-key
ALLOWED_ORIGINS=http://localhost:5173,http://localhost:3000
OPENAI_API_KEY=sk-...
GITHUB_TOKEN=ghp_...
```

### Frontend .env
```ini
VITE_API_URL=http://localhost:5000/api/v1
VITE_API_BASE_URL=http://localhost:5000
VITE_APP_NAME=AutoPilotDev
VITE_APP_VERSION=1.0.0
```

---

## 🤝 Contributing

Contributions are welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

---

## 📄 License

This project is licensed under the MIT License - see LICENSE file for details.

---

## 🆘 Support

For issues and questions:
1. Check the Troubleshooting section above
2. Review backend logs: `backend/logs/app.log`
3. Check browser console (F12) for frontend errors
4. Verify all `.env` files are correctly configured
5. Ensure ports 5000 and 5173 are not in use

**Quick Debug Checklist:**
- [ ] Backend running on port 5000
- [ ] Frontend running on port 5173
- [ ] `.env` files exist and configured
- [ ] MongoDB is running
- [ ] CORS ALLOWED_ORIGINS includes localhost:5173
- [ ] No port conflicts
- [ ] npm install completed in both directories

---

## 🎉 Ready to Get Started?

1. Install dependencies: `npm install` in both directories
2. Configure `.env` files
3. Start backend: `npm start` in `backend/`
4. Start frontend: `npm run dev` in `frontend/`
5. Open http://localhost:5173
6. Test connection via Dashboard

**Status**: 🟢 Ready for Development

Good luck with your project! 🚀
#   A u t o p i l o t d e v 2 . 0  
 