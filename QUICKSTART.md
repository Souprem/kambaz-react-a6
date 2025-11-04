# Quick Start Guide

## 🚀 Get Started in 3 Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

### 3. Open Browser
Visit: http://localhost:3000

---

## 📍 Important URLs

- **Landing Page**: http://localhost:3000 (redirects to Dashboard)
- **Labs**: http://localhost:3000/Labs
- **Lab 4**: http://localhost:3000/Labs/Lab4
- **Dashboard**: http://localhost:3000/Dashboard
- **Sign In**: http://localhost:3000/Account/Signin

---

## 🔑 Test Credentials

| User | Password | Role | Purpose |
|------|----------|------|---------|
| alice | alice123 | Student | View-only access |
| bob | bob123 | Faculty | Full CRUD access |
| admin | admin123 | Admin | Administrative access |

---

## ✅ What to Test

### Lab 4 (`/Labs/Lab4`)
1. ✅ Click the buttons in event handling examples
2. ✅ Modify state in Counter, String, Date, Object, Array examples
3. ✅ Use Redux Counter (increment/decrement)
4. ✅ Try Add Redux calculator
5. ✅ Create, edit, delete todos

### Kambaz Dashboard (`/Dashboard`)
1. ✅ Sign in as **bob** (Faculty) to test CRUD
2. ✅ Add a new course
3. ✅ Edit a course
4. ✅ Delete a course
5. ✅ Click on a course to view details

### Modules (`/Courses/[cid]/Modules`)
1. ✅ Click "+ Module" to create
2. ✅ Click pencil icon to edit inline
3. ✅ Press Enter to save edits
4. ✅ Click trash icon to delete

### Assignments (`/Courses/[cid]/Assignments`)
1. ✅ Click "+ Assignment" to create
2. ✅ Fill out form and save
3. ✅ Click pencil to edit
4. ✅ Click trash to delete (with confirmation)

---

## 🏗️ Build for Production

```bash
# Build the application
npm run build

# Start production server
npm start
```

---

## 📦 Deploy to Vercel

### Option 1: Via Dashboard
1. Push code to GitHub
2. Go to https://vercel.com
3. Click "New Project"
4. Import your repository
5. Click "Deploy"

### Option 2: Via CLI
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Deploy to production
vercel --prod
```

---

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or use a different port
npm run dev -- -p 3001
```

### Module Not Found
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Build Errors
```bash
# Check TypeScript
npm run build

# Fix linting
npm run lint
```

---

## 📚 More Information

- **Full Documentation**: See `README.md`
- **Deployment Guide**: See `DEPLOYMENT.md`
- **Completion Summary**: See `../COMPLETION_SUMMARY.md`

---

**Need Help?** Check the documentation files or the source code comments!

