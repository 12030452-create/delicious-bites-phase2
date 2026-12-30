const jwt = require("jsonwebtoken"); // 🔴 Import JWT package to verify authentication tokens

require("dotenv").config(); // Load environment variables from .env

// ==========================================
// AUTHENTICATION MIDDLEWARE
// ==========================================

function authenticate(req, res, next) { // 🔴 Middleware verifies the user's identity

    const authHeader = req.headers.authorization; // 🔴 Retrieve Authorization header from frontend

    if (!authHeader || !authHeader.startsWith("Bearer ")) { // Check if token is missing or incorrectly formatted

        return res.status(401).json({ // 🔴 HTTP 401 means unauthorized

            message: "Please login first" // Return error message

        });

    }

    const token = authHeader.slice(7); // Extract token by removing "Bearer "

    try { // Handle invalid or expired tokens

        const decoded = jwt.verify( // 🔴 Verify JWT signature and expiration

            token, // Token received from frontend

            process.env.JWT_SECRET, // 🔴 Secret key used to verify the token

            { algorithms: ["HS256"] } // Allow the expected signing algorithm

        );

        req.user = decoded; // 🔴 Store verified user ID and role in the request

        next(); // 🔴 Allow request to continue to the next middleware or API

    } catch (error) { // Handle invalid or expired tokens

        return res.status(401).json({ // Reject unauthorized request

            message: "Invalid or expired token" // Return error message

        });

    }

}

// ==========================================
// ADMIN AUTHORIZATION MIDDLEWARE
// ==========================================

function isAdmin(req, res, next) { // 🔴 Middleware checks administrator permissions

    if (!req.user || req.user.role !== "admin") { // 🔴 Check whether authenticated user is an administrator

        return res.status(403).json({ // 🔴 HTTP 403 means forbidden

            message: "Admin access required" // Return access denied message

        });

    }

    next(); // 🔴 Allow administrator to access the protected API

}

// ==========================================
// EXPORT MIDDLEWARE
// ==========================================

module.exports = { authenticate, isAdmin }; // 🔴 Export both functions to server.js