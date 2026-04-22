# Simple Card List Application

This is a full-stack web application, featuring a React frontend and a Node.js/Express backend, allowing users to view a responsive grid of products and delete them.

## Step-by-Step Launch Instructions

To run this project locally, you will need to start both the backend server and the frontend application in separate terminal windows.

### 1. Launch the Backend
Open your terminal, navigate to the `backend` folder, install the dependencies, and start the server.

```bash
cd backend
npm install
node index.js
```
*The backend server will start running on `http://localhost:5000`.*

### 2. Launch the Frontend
Open a **new, separate terminal window**, navigate to the `frontend` folder, install the dependencies, and start the React app.

```bash
cd frontend
npm install
npm start
```
*The frontend application will automatically open in your browser at `http://localhost:3000`.*

---

### Note on Data
The product data is stored in-memory on the backend server. Deleting a product removes it from both the frontend UI and the backend array. 

If you wish to reset the application and restore all deleted products, simply stop the backend server (`Ctrl + C`) and restart it (`node index.js`), then refresh your browser page.

## Tech Stack
* **Frontend:** React, Material UI, Axios
* **Backend:** Node.js, Express.js

*This project was developed as a technical assessment for A Round Entertainment.*