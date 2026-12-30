import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"; // 🔴 Import React Router components

import { CartProvider } from "./context/CartContext"; // 🔴 Import shared shopping cart provider

import Navbar from "./components/Navbar"; // Import navigation bar

import Home from "./pages/Home"; // Import Home page
import Menu from "./pages/Menu"; // Import Menu page
import Cart from "./pages/Cart"; // Import shopping cart page
import Checkout from "./pages/Checkout"; // Import checkout page
import Login from "./pages/Login"; // Import login page
import Signup from "./pages/Signup"; // Import signup page
import CustomerDashboard from "./pages/CustomerDashboard"; // 🔴 Import customer dashboard
import AdminDashboard from "./pages/AdminDashboard"; // 🔴 Import administrator dashboard

import "./App.css"; // Import application CSS

// ==========================================
// PROTECTED ROUTES
// ==========================================

function ProtectedRoute({ children, role }) { // 🔴 Receive component and required role through props

  const token = localStorage.getItem("token"); // 🔴 Retrieve stored JWT token

  let user = null; // Initialize user variable

  try { // Handle invalid stored information

    user = JSON.parse(localStorage.getItem("user")); // 🔴 Convert JSON string into JavaScript object

  } catch (error) { // Handle invalid JSON

    user = null; // Treat invalid user information as logged out

  }

  if (!token || !user) { // 🔴 Check whether login information exists

    return <Navigate to="/login" replace />; // Redirect guests to Login

  }

  if (user.role !== role) { // 🔴 Check required user role (RBAC)

    return <Navigate to="/" replace />; // Redirect unauthorized users to Home

  }

  return children; // 🔴 Display requested component if access is allowed

}

// ==========================================
// MAIN APPLICATION
// ==========================================

function App() { // Create main application component

  return ( // Return JSX interface

    <BrowserRouter> {/* 🔴 Enable React Router navigation */}

      <CartProvider> {/* 🔴 Share shopping cart data across components */}

        <Navbar /> {/* Display navigation bar on every page */}

        <Routes> {/* 🔴 Group application routes */}

          {/* PUBLIC ROUTES */}

          <Route path="/" element={<Home />} /> {/* 🔴 Display Home page */}

          <Route path="/menu" element={<Menu />} /> {/* Display restaurant menu */}

          <Route path="/cart" element={<Cart />} /> {/* Display shopping cart */}

          <Route path="/login" element={<Login />} /> {/* Display login page */}

          <Route path="/signup" element={<Signup />} /> {/* Display registration page */}

          {/* CUSTOMER CHECKOUT */}

          <Route
            path="/checkout" // Checkout URL
            element={ // Define component to display

              <ProtectedRoute role="user"> {/* 🔴 Allow customers only */}

                <Checkout /> {/* Display checkout page */}

              </ProtectedRoute>

            }
          />

          {/* CUSTOMER DASHBOARD */}

          <Route
            path="/dashboard" // Customer dashboard URL
            element={ // Define component to display

              <ProtectedRoute role="user"> {/* 🔴 Check customer role */}

                <CustomerDashboard /> {/* Display customer orders */}

              </ProtectedRoute>

            }
          />

          {/* ADMIN DASHBOARD */}

          <Route
            path="/admin" // Administrator dashboard URL
            element={ // Define component to display

              <ProtectedRoute role="admin"> {/* 🔴 Restrict access to administrators */}

                <AdminDashboard /> {/* Display administrator dashboard */}

              </ProtectedRoute>

            }
          />

          {/* UNKNOWN ROUTES */}

          <Route path="*" element={<Navigate to="/" replace />} /> {/* Redirect unknown URLs to Home */}

        </Routes>

      </CartProvider>

    </BrowserRouter>

  );

}

export default App; // 🔴 Export application component for index.js