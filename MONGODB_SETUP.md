# MongoDB Setup Guide

This guide helps you set up MongoDB for the Smart Learning Placement System.

## Option 1: MongoDB Atlas (Cloud - Recommended)

### Steps:

1. **Create MongoDB Atlas Account**
   - Visit [mongodb.com/cloud/atlas](https://mongodb.com/cloud/atlas)
   - Sign up for a free account
   - Create a new project

2. **Create a Cluster**
   - Click "Create" to build a new cluster
   - Choose the free tier (M0 Sandbox)
   - Select your region
   - Wait for cluster to be ready (5-10 minutes)

3. **Create Database User**
   - Go to "Database Access" → "Add New Database User"
   - Username: `admin`
   - Password: Generate a strong password and save it securely
   - Select "Read and write to any database"
   - Click "Add User"

4. **Get Connection String**
   - Go to "Database" → "Connect"
   - Choose "Drivers" option
   - Select "Node.js" driver
   - Copy the connection string
   - Replace `<password>` with your actual password

5. **Set Network Access**
   - Go to "Network Access"
   - Click "Add IP Address"
   - Select "Allow access from anywhere" (0.0.0.0/0) for development
   - For production, add specific IP addresses

6. **Configure Backend**
   - Create `backend/.env` file:
     ```
     PORT=5000
     MONGO_URI=mongodb+srv://admin:<password>@cluster0.xxxxx.mongodb.net/smart_learning?retryWrites=true&w=majority
     JWT_SECRET=your_secure_jwt_secret_here
     NODE_ENV=development
     ```

---

## Option 2: Local MongoDB

### Windows Installation:

1. **Download MongoDB Community Server**
   - Visit [mongodb.com/try/download/community](https://mongodb.com/try/download/community)
   - Download Windows installer
   - Run the installer and follow setup wizard

2. **Start MongoDB Service**
   ```powershell
   # MongoDB should start automatically after installation
   # To verify it's running:
   mongo --version
   ```

3. **Configure Backend**
   - Create `backend/.env` file:
     ```
     PORT=5000
     MONGO_URI=mongodb://localhost:27017/smart_learning
     JWT_SECRET=your_secure_jwt_secret_here
     NODE_ENV=development
     ```

### Mac Installation:

```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

### Linux Installation:

```bash
# Ubuntu/Debian
sudo apt-get install -y mongodb
sudo systemctl start mongodb
```

---

## Option 3: Docker (Easiest)

The project includes Docker setup. Use this for local development:

```bash
docker-compose up --build
```

This will:
- Start a MongoDB container
- Start the backend server connected to MongoDB
- Set `MONGO_URI=mongodb://mongo:27017/smart_learning`

For local development without Docker, the backend automatically:
1. Tries to connect to environment `MONGO_URI`
2. Falls back to local MongoDB at `localhost:27017`
3. Uses in-memory MongoDB for testing (if `mongodb-memory-server` is installed)

---

## Verify MongoDB Connection

Once configured, test the connection:

```bash
cd backend
npm install
npm run dev
```

You should see in console:
```
MongoDB Connected (env MONGO_URI)
# OR
MongoDB Connected (localhost)
# OR
MongoDB Connected (in-memory)

Server Running On Port 5000
```

---

## Frontend Configuration

Create `frontend/.env`:
```
REACT_APP_API_URL=http://localhost:5000
```

For production, update to your deployed backend URL.

---

## Troubleshooting

### "ECONNREFUSED: Connection refused"
- MongoDB is not running
- Check your `MONGO_URI` in `.env`
- Verify MongoDB service is active

### "Authentication failed"
- Check database credentials in `MONGO_URI`
- Ensure user has proper permissions in MongoDB Atlas

### "Cannot find module 'mongoose'"
- Run `npm install` in backend directory

### MongoDB Atlas Connection Timeout
- Add your IP address to "Network Access" in Atlas
- Use IP range `0.0.0.0/0` for development only

---

## Database Collections

The application automatically creates these collections:

- **users** - User accounts (students, trainers, admins)
- **courses** - Course information
- **enrollments** - Student enrollments in courses
- **assignments** - Course assignments
- **submissions** - Student assignment submissions
- **jobs** - Job postings
- **jobapplications** - Student job applications

---

## Next Steps

1. Configure MongoDB (choose one option above)
2. Set up `backend/.env` with your credentials
3. Install dependencies: `cd backend && npm install`
4. Start backend: `npm run dev`
5. Set up frontend in another terminal
6. Push to your git repository
