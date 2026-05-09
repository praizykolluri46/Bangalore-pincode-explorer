# Bangalore Pincode Explorer

A Full Stack web application that allows users to search Bangalore area details using a pincode.

---

# Features

* Search Bangalore locations using pincode
* Displays:

  * Area Name
  * District
  * State
  * Branch Type
  * Delivery Status
* React Frontend
* Node.js + Express Backend
* Uses India Post API
* Responsive UI

---

# Tech Stack

## Frontend

* React.js
* CSS
* Axios

## Backend

* Node.js
* Express.js
* Axios
* CORS

## API

* India Post API

---

# Project Structure

```bash
bangalore-pincode-explorer/
│
├── backend/
│   ├── server.js
│   ├── package.json
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   │
│   ├── src/
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │
│   ├── package.json
│
└── README.md
```

---

# Installation

## 1. Clone or Extract Project

```bash
unzip bangalore-pincode-explorer.zip
```

Open the project in VS Code.

---

# Backend Setup

## Step 1: Open Terminal

```bash
cd backend
```

## Step 2: Install Dependencies

```bash
npm install
```

## Step 3: Run Backend Server

```bash
node server.js
```

Backend runs on:

```bash
http://localhost:5000
```

---

# Frontend Setup

## Step 1: Open New Terminal

```bash
cd frontend
```

## Step 2: Install Dependencies

```bash
npm install
```

## Step 3: Run React App

```bash
npm start
```

Frontend runs on:

```bash
http://localhost:3000
```

---

# Example Pincodes

| Pincode | Area           |
| ------- | -------------- |
| 560001  | Bangalore GPO  |
| 560002  | Bangalore City |
| 560003  | Malleshwaram   |
| 560004  | Basavanagudi   |
| 560034  | Koramangala    |
| 560037  | Marathahalli   |
| 560066  | Whitefield     |

---

# API Used

```bash
https://api.postalpincode.in/pincode/{PINCODE}
```

Example:

```bash
https://api.postalpincode.in/pincode/560001
```

---

# Common Errors

## Error: npm not recognized

Install Node.js and restart VS Code.

Check installation:

```bash
node -v
npm -v
```

---

## Error: Could not find index.html

Create:

```bash
frontend/public/index.html
```

Add:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Bangalore Pincode Explorer</title>
</head>
<body>
  <div id="root"></div>
</body>
</html>
```

---

# Future Improvements

* Google Maps Integration
* Search History
* Dark Mode
* Tailwind CSS UI
* MongoDB Integration
* TypeScript Support
* Karnataka Wide Search
* India Wide Pincode Search
* Deploy Online

---

# Deployment

## Frontend Hosting

* Vercel
* Netlify

## Backend Hosting

* Render
* Railway
* Cyclic

---

# Author

Built using React + Node.js + Express.
