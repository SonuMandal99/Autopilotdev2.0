# Contributing to AutoPilotDev

Thank you for your interest in contributing to AutoPilotDev! We're excited to have you on board. This document provides guidelines and instructions for contributing to the project.

## 🎯 Code of Conduct

- Be respectful and inclusive
- No harassment, discrimination, or offensive behavior
- Assume good intentions
- Report any violations to the project maintainers

## 🚀 Getting Started

### Prerequisites
- Node.js v14 or higher
- MongoDB v4.0 or higher
- Git
- Basic knowledge of Express.js and React

### Setup Development Environment
```bash
# 1. Fork the repository
git clone https://github.com/YOUR_USERNAME/Autopilotdev111.git
cd Autopilotdev111

# 2. Install dependencies
cd backend && npm install
cd ../frontend && npm install

# 3. Configure environment
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env

# 4. Start development servers
# Terminal 1: Backend
cd backend && npm run dev

# Terminal 2: Frontend
cd frontend && npm run dev
```

## 📝 Types of Contributions

### Bug Reports
- **Found a bug?** Open an issue using the [bug report template](.github/ISSUE_TEMPLATE/bug_report.md)
- Include steps to reproduce the issue
- Provide relevant error messages or screenshots
- Mention your environment (OS, Node version, etc.)

### Feature Requests
- **Have an idea?** Open an issue using the [feature request template](.github/ISSUE_TEMPLATE/feature_request.md)
- Describe what you want and why
- Provide use cases and examples
- Consider edge cases

### Code Contributions
- Fork the repository
- Create a feature branch: `git checkout -b feature/your-feature-name`
- Make your changes following the code style guidelines
- Write or update tests
- Submit a pull request

### Documentation
- Improve README, API docs, or comments
- Add examples and tutorials
- Fix typos and clarify confusing sections
- Create or update guides

## 🎨 Code Style Guidelines

### JavaScript/Node.js
```javascript
// Use const/let, not var
const value = 'example';

// Use arrow functions where appropriate
const handleClick = () => { };

// Use descriptive variable names
const userEmail = 'user@example.com'; // Good
const ue = 'user@example.com';         // Bad

// Add comments for complex logic
// Initialize array with user IDs from the database
const userIds = users.map(user => user.id);

// Use proper error handling
try {
  const result = await fetchData();
} catch (error) {
  logger.error('Error fetching data:', error);
  throw error;
}
```

### React/Frontend
```javascript
// Use functional components
const MyComponent = () => {
  return <div>Component</div>;
};

// Use descriptive prop names
<UserCard userName="John" userEmail="john@example.com" />

// Organize imports: React → External → Internal
import React from 'react';
import axios from 'axios';
import { Button } from '@components';
```

### Database/Models
```javascript
// Follow schema conventions
const schema = new Schema({
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  createdAt: { type: Date, default: Date.now }
});
```

## 🧪 Testing

Before submitting a PR:

```bash
# Run linting
npm run lint

# Fix linting issues
npm run lint:fix

# Run tests (if available)
npm test

# Format code
npm run format
```

## 📋 Pull Request Process

1. **Update your fork** with the latest main branch
   ```bash
   git fetch upstream
   git rebase upstream/main
   ```

2. **Create a descriptive PR title**
   - ✅ `feat: add docker image registry integration`
   - ✅ `fix: resolve memory leak in deployment service`
   - ❌ `fix stuff`

3. **Provide a detailed PR description**
   - What changes were made and why
   - Related issue numbers (if applicable)
   - Testing done
   - Screenshots (if UI changes)

4. **Keep commits clean**
   - One logical change per commit
   - Write clear commit messages

5. **Respond to feedback**
   - Address reviewer comments promptly
   - Push updates to the same PR branch

6. **Pass all checks**
   - CI/CD pipeline must pass
   - Code review approval required

## 🐛 Git Workflow

```bash
# Before starting work
git checkout main
git pull origin main

# Create feature branch
git checkout -b feature/my-feature

# Make changes and commit
git add .
git commit -m "feat: describe your changes"

# Push to your fork
git push origin feature/my-feature

# Create Pull Request on GitHub
```

## 📚 Project Structure

- `backend/` - Express.js API server
- `frontend/` - React application
- `devops/` - Docker, Kubernetes, CI/CD configs
- `docs/` - Documentation
- `scripts/` - Utility scripts

## 🔍 Code Review Checklist

When reviewing code, check for:
- [ ] Follows coding style guidelines
- [ ] No unnecessary code or dead code
- [ ] Proper error handling
- [ ] Comments for complex logic
- [ ] Tests pass
- [ ] No security vulnerabilities
- [ ] Backward compatibility maintained

## 📞 Need Help?

- **Questions?** Open a discussion or issue
- **Security issues?** Email maintainers privately
- **Chat?** Join our community discussions

## ✨ Recognition

Contributors will be:
- Added to CONTRIBUTORS.md
- Mentioned in release notes
- Recognized in the GitHub repository

---

Thank you for contributing to AutoPilotDev! 🚀
