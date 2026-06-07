# Patient Self Check-In Kiosk

## Overview
The Patient Self Check-In Kiosk is a web application that allows patients to register themselves, 
receive a token number, and view registration details. An admin dashboard is also provided to view 
and manage patient records.

## Tech Stack

### Frontend

* React + vite
* React Router
* Fetch API

### Backend

* FastAPI
* SQLAlchemy

### Database

* SQLite

## Features

* Patient Registration
* Form Validation
* Token Generation
* Print Token
* Auto Return to Welcome Screen
* Admin Dashboard
* Search Patients by Name
* Filter Patients by Department
* SQLite Database Storage

## Project Structure

Patient-Self-Checkin-Kiosk

├── frontend

│ ├── public

│ ├── src

│ │ ├── pages

│ │ │ ├── Welcome.jsx

│ │ │ ├── Register.jsx

│ │ │ ├── Token.jsx

│ │ │ └── Admin.jsx

│ │ ├── App.jsx

│ │ ├── App.css

│ │ ├── main.jsx

│ │ └── index.css

│ ├── package.json

│ ├── package-lock.json

│ └── vite.config.js

├── backend

│ ├── main.py

│ ├── database.py

│ ├── models.py

│ ├── schemas.py

│ └── hospital.db

└── README.md

## Frontend Setup
cd frontend
npm install
npm run dev


## Backend Setup
cd backend
pip install fastapi uvicorn sqlalchemy pydantic
uvicorn main:app --reload

## Application Workflow

1. Patient opens Welcome Screen.
2. Patient completes registration form.
3. Form validation is performed.
4. Patient information is stored in SQLite.
5. Token number is generated.
6. Token page is displayed.
7. Admin dashboard displays all registered patients.
