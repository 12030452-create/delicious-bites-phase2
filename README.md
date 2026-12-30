# Delicious Bites 🍔

## CSCI426 – Web Programming – Phase 2

**Student:** Ali Skaff  
**Student ID:** 12030452  
**University:** Lebanese International University (LIU)  
**Semester:** Fall 2026–2027

## Project Description

Delicious Bites is a full-stack restaurant ordering website.
Customers can browse food items, manage their shopping cart,
create accounts, place orders and track their current orders.

Administrators can manage food items and update customer
order statuses through a dedicated dashboard.

## Live Website

https://12030452-create.github.io/delicious-bites-phase2/

## Backend API

https://delicious-bites-phase2-production.up.railway.app/api/foods

## Technologies Used

### Frontend

- React.js
- React Router
- Context API
- JavaScript
- HTML and CSS
- Fetch API

### Backend

- Node.js
- Express.js
- MySQL2
- JWT (JSON Web Token)
- Bcrypt.js
- Multer
- Dotenv
- CORS

### Database and Hosting

- MySQL
- XAMPP (Local Development)
- Railway (Backend and Database)
- GitHub Pages (Frontend)
- Git and GitHub

## Features

### Guest

- Browse the homepage
- View the restaurant menu
- Add food items to the cart
- Register and log in

### Customer

- Manage shopping cart quantities
- Remove cart items
- Proceed to checkout
- Place food orders
- Track current orders

### Administrator

- Access the admin dashboard
- Add new food items
- View food items
- Update food information
- Delete food items
- Upload food images
- View customer orders
- Update order statuses

## Database Structure

The database contains four related tables.

| Table | Description |
|-------|-------------|
| users | Stores account information and user roles |
| foods | Stores menu items, prices and images |
| orders | Stores customer orders and delivery information |
| order_items | Stores food items belonging to each order |

### Relationships

- One user can have multiple orders.
- One order can contain multiple order items.
- One food item can appear in multiple order items.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/foods | Retrieve food items |
| POST | /api/foods | Add a food item |
| PUT | /api/foods/:id | Update a food item |
| DELETE | /api/foods/:id | Delete a food item |
| POST | /api/signup | Register a user |
| POST | /api/login | Authenticate a user |
| POST | /api/orders | Place an order |
| GET | /api/my-orders | Retrieve customer orders |

## Authentication and Authorization

- Password hashing using Bcrypt.
- Authentication using JWT.
- Role-based access control.
- Protected frontend routes.
- Backend authorization middleware.
- Parameterized SQL queries.
- Environment variables for database credentials.

## Installation and Setup

### 1. Clone the repository

    git clone https://github.com/12030452-create/delicious-bites-phase2.git
    cd delicious-bites-phase2

### 2. Install frontend dependencies

    npm install

### 3. Install backend dependencies

    cd backend
    npm install

### 4. Configure the database

Start MySQL using XAMPP.

Create a database named delicious_bites.

Import the following file using phpMyAdmin:

    database/delicious_bites.sql

### 5. Configure environment variables

Create a .env file inside the backend folder.

    DB_HOST=localhost
    DB_USER=root
    DB_PASSWORD=
    DB_NAME=delicious_bites
    DB_PORT=3306
    PORT=5000
    JWT_SECRET=replace_with_a_random_secret

Generate a unique JWT secret before starting the server.

### 6. Start the backend

Inside the backend directory:

    npm start

The backend runs at http://localhost:5000

### 7. Start the frontend

Open another terminal in the main project directory.

    npm start

The frontend runs at http://localhost:3000

The deployed frontend uses the Railway backend.
For fully local development, replace the Railway backend
URL in the React source files with http://localhost:5000.

## Project Structure

    delicious-bites-phase2/
    ├── backend/
    │   ├── auth.js
    │   ├── db.js
    │   ├── server.js
    │   └── package.json
    ├── database/
    │   └── delicious_bites.sql
    ├── public/
    │   └── images/
    ├── src/
    │   ├── components/
    │   ├── context/
    │   ├── pages/
    │   ├── App.js
    │   └── index.js
    ├── package.json
    └── README.md

## Future Improvements

- Online payment integration
- Customer reviews and ratings
- Food search and filtering
- Customer loyalty points
- Real-time order notifications

## Author

Ali Skaff

Lebanese International University

CSCI426 – Phase 2

## Application Screenshots

### Home Page
![Home Page](screenshots/home.png)

### Food Menu
![Food Menu](screenshots/menu.png)

### Sign Up
![Sign Up](screenshots/signup.png)

### Login
![Login](screenshots/login.png)

### Shopping Cart
![Shopping Cart](screenshots/cart.png)

### Checkout
![Checkout](screenshots/checkout.png)

### Customer Dashboard
![Customer Dashboard](screenshots/customerdashboard.png)

### Admin Dashboard
![Admin Dashboard](screenshots/admindashboard.png)

### Admin Order Management
![Order Management](screenshots/admindashboard2.png)

### Add New Food
![Add Food](screenshots/admindashboard3.png)

### Edit and Delete Food
![Menu Management](screenshots/admindashboard4.png)
