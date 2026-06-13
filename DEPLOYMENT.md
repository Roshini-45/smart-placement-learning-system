# Deployment Guide

This guide covers deploying the Smart Learning Placement System to production.

## Backend Deployment Options

### Option 1: Render (Recommended for beginners)

1. **Create Account**
   - Visit [render.com](https://render.com)
   - Sign up and connect your GitHub account

2. **Deploy Backend**
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Select the repository branch (master)
   - Configure:
     - **Name**: `smart-learning-backend`
     - **Runtime**: Node
     - **Build Command**: `cd backend && npm install`
     - **Start Command**: `cd backend && npm start`
   - Add environment variables:
     ```
     MONGO_URI=your_mongodb_atlas_connection_string
     JWT_SECRET=your_secure_jwt_secret
     NODE_ENV=production
     ```
   - Click "Create Web Service"

3. **Get Backend URL**
   - Once deployed, you'll get a URL like `https://smart-learning-backend.onrender.com`
   - Note this for frontend configuration

### Option 2: Railway

1. **Create Account** at [railway.app](https://railway.app)

2. **Connect Repository**
   - Create new project
   - Connect GitHub repository

3. **Configure**
   - Select backend directory: `./backend`
   - Add environment variables same as above
   - Deploy

### Option 3: Heroku

```bash
# Install Heroku CLI
npm install -g heroku

# Login
heroku login

# Create app
heroku create your-app-name

# Add environment variables
heroku config:set MONGO_URI=your_mongodb_uri
heroku config:set JWT_SECRET=your_jwt_secret
heroku config:set NODE_ENV=production

# Deploy
git push heroku master
```

---

## Frontend Deployment Options

### Option 1: Vercel (Recommended)

1. **Create Account** at [vercel.com](https://vercel.com)

2. **Connect Repository**
   - Click "Import Project"
   - Select your GitHub repository

3. **Configure**
   - Framework: React
   - Root Directory: `./frontend`
   - Environment Variables:
     ```
     REACT_APP_API_URL=https://your-backend-url.onrender.com
     ```
   - Deploy

4. **Custom Domain** (Optional)
   - Go to project settings
   - Add your custom domain

### Option 2: Netlify

1. **Connect Repository** at [netlify.com](https://netlify.com)

2. **Build Settings**
   - Build command: `npm run build`
   - Publish directory: `frontend/build`
   - Environment: `REACT_APP_API_URL=your_backend_url`

3. **Deploy**
   - Site goes live automatically

### Option 3: GitHub Pages

```bash
# Update package.json
"homepage": "https://yourusername.github.io/repo-name"

# Build
npm --prefix frontend run build

# Deploy (requires gh-pages package)
npm install --save-dev gh-pages
npm --prefix frontend run deploy
```

---

## Full Stack Deployment (Single Server)

Deploy both frontend and backend together:

### On Render/Railway/Heroku:

1. **Configure Backend to Serve Frontend**
   
   Update `backend/server.js`:
   ```javascript
   const express = require("express");
   const path = require("path");
   
   // ... existing setup ...
   
   // Serve frontend
   const frontendBuild = path.join(__dirname, "../frontend/build");
   app.use(express.static(frontendBuild));
   
   // Catch-all route for React Router
   app.get("*", (req, res) => {
     res.sendFile(path.join(frontendBuild, "index.html"));
   });
   ```

2. **Build Frontend**
   ```bash
   cd frontend
   npm run build
   ```

3. **Update Root package.json**
   ```json
   {
     "scripts": {
       "build": "npm --prefix frontend run build",
       "start": "npm --prefix backend start"
     }
   }
   ```

4. **Deploy**
   - Platform detects Node.js project
   - Runs `npm install` in both directories
   - Runs `npm run build` (if defined)
   - Starts with `npm start`

---

## Environment Variables Reference

### Backend (`backend/.env`)
```
PORT=5000
MONGO_URI=mongodb+srv://user:password@cluster.mongodb.net/dbname
JWT_SECRET=your_very_secure_secret_key_here
NODE_ENV=production
```

### Frontend (`frontend/.env`)
```
REACT_APP_API_URL=https://your-backend-domain.com
```

---

## MongoDB Atlas Configuration

### Create Database User
1. Go to MongoDB Atlas Dashboard
2. Database Access → Add New Database User
3. Username: `production_user`
4. Password: Generate strong password
5. Privileges: Read and write to any database

### Network Access
1. Go to Network Access
2. Add IP Address for your server
3. For cloud deployments, use `0.0.0.0/0` (allows all IPs)

### Connection String
```
mongodb+srv://production_user:password@cluster.mongodb.net/smart_learning?retryWrites=true&w=majority
```

---

## SSL/HTTPS

Most platforms (Vercel, Netlify, Render) provide free SSL certificates automatically.

---

## Performance Optimization

### Frontend
- Vercel/Netlify automatically optimize builds
- Enable caching headers

### Backend
- Use production-grade Node (set `NODE_ENV=production`)
- MongoDB Atlas auto-scales on free tier up to shared cluster limits
- Consider upgrading to M2 cluster for production

---

## Monitoring

### Render
- View logs in dashboard
- Alerts for errors/restarts

### Vercel
- Analytics included
- Function logs available

### Heroku
- `heroku logs --tail`

---

## Custom Domain

### For Frontend (Vercel/Netlify)
1. Update DNS provider with CNAME record
2. Add domain in platform settings

### For Backend (Render/Railway)
1. Configure DNS CNAME
2. Add domain in platform settings

---

## Troubleshooting

### Backend won't start
- Check MongoDB URI is correct
- Verify environment variables are set
- Check logs for errors

### Frontend can't connect to backend
- Verify `REACT_APP_API_URL` is correct
- Check CORS is enabled in backend
- Ensure backend URL is accessible

### Database connection timeout
- Add server IP to MongoDB Atlas Network Access
- Check firewall settings

---

## GitHub Actions CI/CD

The project includes `.github/workflows/ci.yml` for automated testing and deployment.

Configure secrets in GitHub:
- `VERCEL_TOKEN`
- `VERCEL_ORG_ID`
- `VERCEL_PROJECT_ID`

Then manual deploy is available in Actions tab.

---

## Quick Deployment Checklist

- [ ] MongoDB Atlas cluster created and credentials configured
- [ ] Backend environment variables set
- [ ] Frontend environment variables set
- [ ] Backend deployed and accessible
- [ ] Frontend `REACT_APP_API_URL` points to deployed backend
- [ ] Frontend deployed and accessible
- [ ] Custom domain configured (if needed)
- [ ] SSL/HTTPS working
- [ ] Tested login, course enrollment, job application flow
- [ ] Verified database stores data correctly
