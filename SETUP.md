# iMatch – Quick Setup Guide

This guide is for anyone who already has Node.js, npm, and MongoDB installed.
Follow these steps to run the project without confusion.

---

## 1. Clone the Project

Open your terminal and run:

```bash
git clone https://github.com/SHUBHJITENDRABHAIPRAJAPATI/imatch-app.git
cd imatch-app
```

---

## 2. Backend Setup

Go to backend folder:

```bash
cd imatch-backend
npm install
```

### Create .env file

Inside `imatch-backend`, create a file named `.env`

Add this:

```
MONGODB_URI=mongodb://localhost:27017/imatch
JWT_SECRET=imatch_secret
PORT=5001
```

If you are using MongoDB Atlas, replace the URI with your connection string.

---

## 3. Connect MongoDB (Compass)

* Open MongoDB Compass
* Click "New Connection"
* Paste your connection string:

  * Local: `mongodb://localhost:27017`
  * Atlas: your cluster URL
* Click connect
* You should see the database (it will be created automatically when app runs)

---

## 4. Start Backend

```bash
node server.js
```

If everything is correct, you should see:

```
Server running on port 5001
Connected to MongoDB
```

Leave this terminal running.

---

## 5. Frontend Setup

Open a new terminal:

```bash
cd imatch-frontend
npm install
npm start
```

---

## 6. Run the App

Open your browser and go to:

```
http://localhost:3001
```

Create an account and test the app.

---

## 7. Daily Use

Every time you work on the project:

Backend:

```bash
cd imatch-backend
node server.js
```

Frontend (new terminal):

```bash
cd imatch-frontend
npm start
```

---

## 8. Common Issues

### Backend not starting

Make sure you are inside the correct folder and run:

```bash
npm install
node server.js
```

### MongoDB not connecting

* Check if MongoDB is running
* Verify connection string in `.env`

### Frontend errors

```bash
cd imatch-frontend
rm -rf node_modules
npm install
npm start
```

---

## 9. Git Commands (Push Your Work)

After making changes:

```bash
git add .
git commit -m "your message"
git push origin main
```

---

## 10. Get Latest Code

If someone updated the project:

```bash
git pull origin main
```

Then restart backend and frontend if needed.

---

## Final Note

If something breaks, read the error carefully and fix step by step. Most issues come from wrong folder, missing install, or incorrect .env values.
