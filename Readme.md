# Match – Setup Guide

## About the Project

iMatch is a social platform where users can connect with people who share similar interests.
Built using:

* React (Frontend)
* Node.js (Backend)
* MongoDB (Database)

---

## Requirements

Make sure you have:

* A laptop (Mac / Windows / Linux)
* Internet connection
* Basic terminal knowledge

---

## Step 1: Install Required Software

### 1. Install Node.js

Download and install from: https://nodejs.org/
Install **LTS version**

Check installation:

```bash
node --version
npm --version
```

---

### 2. Setup MongoDB

#### Option A (Recommended): MongoDB Atlas (Cloud)

1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a **Free Cluster**
4. Click **Connect → Connect your application**
5. Copy connection string

Example:

```
mongodb+srv://username:password@cluster.mongodb.net/
```

---

#### Option B: Local MongoDB

**Mac:**

```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**Windows:**

* Download MongoDB Community Server
* Install MongoDB Compass

---

## Step 2: Clone the Project

```bash
git clone https://github.com/SHUBHJITENDRABHAIPRAJAPATI/imatch-app.git
cd imatch-app
```

---

## Step 3: Backend Setup

```bash
cd imatch-backend
npm install
```

### Create `.env` file

Inside `imatch-backend`, create a file named `.env`:

```
MONGODB_URI=your_connection_string_here
JWT_SECRET=imatch_secret
PORT=5001
```

---

### Start Backend

```bash
node server.js
```

Expected output:

```
Server running on port 5001
Connected to MongoDB
```

---

## Step 4: Frontend Setup

Open a new terminal:

```bash
cd imatch-frontend
npm install
npm start
```

---

## Step 5: Run the App

Open browser:

```
http://localhost:3001
```

Create account → Login → Start using iMatch

---

## Daily Workflow

Every time you run the project:

### 1. Start Backend

```bash
cd imatch-backend
node server.js
```

### 2. Start Frontend (new terminal)

```bash
cd imatch-frontend
npm start
```

### 3. Open Browser

```
http://localhost:3001
```

---

## 🛠️ Troubleshooting

### Backend not starting

```bash
cd imatch-backend
npm install
node server.js
```

---

### MongoDB connection error

* Check connection string
* Verify username & password

---

### Frontend not working

```bash
cd imatch-frontend
rm -rf node_modules
npm install
npm start
```

---

### Port already in use

Change in `.env`:

```
PORT=5002
```

---

## Update Project

```bash
git pull origin main
```

Then reinstall dependencies if needed.

---

## Push Changes

```bash
git add .
git commit -m "your message"
git push origin main
```

---

## ⚡ Quick Commands

| Task                 | Command                                        |
| -------------------- | ---------------------------------------------- |
| Start backend        | `cd imatch-backend && node server.js`          |
| Start frontend       | `cd imatch-frontend && npm start`              |
| Install dependencies | `npm install`                                  |
| Pull latest code     | `git pull origin main`                         |
| Push changes         | `git add . && git commit -m "msg" && git push` |

---

## Need Help?

* Check errors in terminal
* Ask Professionals
* Reach me:shubhjitendrabhai.prajapati@Student.sl.on.ca
* Share screenshot of issue

---

## Final Note

If everything runs without errors → you're good 
If not → debug step by step (totally normal in coding)

---
