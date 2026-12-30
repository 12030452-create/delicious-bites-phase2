const express = require("express"); // 🔴 Import Express framework
const cors = require("cors"); // 🔴 Allow frontend and backend communication
require("dotenv").config(); // 🔴 Load environment variables

const db = require("./db"); // 🔴 Import MySQL connection
const bcrypt = require("bcryptjs"); // 🔴 Import password hashing library
const jwt = require("jsonwebtoken"); // 🔴 Import JWT authentication library
const multer = require("multer"); // Import image upload library
const path = require("path"); // Manage file paths
const fs = require("fs"); // Manage files and folders
const crypto = require("crypto"); // Generate unique filenames

const { authenticate, isAdmin } = require("./auth"); // 🔴 Import authentication and authorization middleware

// ==========================================
// EXPRESS CONFIGURATION
// ==========================================

const app = express(); // 🔴 Create Express application

app.use(cors()); // Enable cross-origin requests
app.use(express.json()); // 🔴 Parse JSON request bodies

const PORT = process.env.PORT || 5000; // Server port

const pool = db.promise(); // 🔴 Enable async/await with MySQL

if (!process.env.JWT_SECRET?.trim()) { // Check authentication secret

    throw new Error("Please configure JWT_SECRET in .env");

}

// ==========================================
// HELPER FUNCTIONS
// ==========================================

function asyncHandler(handler) { // Handle asynchronous route errors

    return (req, res, next) => { // Receive Express parameters

        Promise.resolve(handler(req, res, next)).catch(next); // Forward errors to Express

    };

}

function requestError(status, message) { // Create custom errors

    const error = new Error(message); // Create error object

    error.status = status; // Assign HTTP status

    return error; // Return error

}

function requireCustomer(req, res, next) { // 🔴 Customer authorization middleware

    if (req.user.role !== "user") { // Check authenticated user role

        return res.status(403).json({
            message: "Customer access required"
        });

    }

    next(); // 🔴 Continue to API

}

// ==========================================
// IMAGE CONFIGURATION
// ==========================================

const uploadFolder = path.join(__dirname, "uploads"); // Upload folder location

fs.mkdirSync(uploadFolder, { recursive: true }); // Create folder if missing

app.use("/uploads", express.static(uploadFolder)); // Serve uploaded images

const upload = multer({ // Configure image upload

    storage: multer.memoryStorage(), // Temporarily store file in memory

    limits: {
        fileSize: 5 * 1024 * 1024, // Maximum image size 5 MB
        files: 1 // One image per upload
    },

    fileFilter: (req, file, cb) => { // Validate file type

        const allowed = ["image/jpeg", "image/png", "image/webp"];

        if (!allowed.includes(file.mimetype)) { // Reject unsupported files

            return cb(requestError(400, "Invalid image type"));

        }

        cb(null, true); // Accept image

    }

});

// ==========================================
// TEST SERVER
// ==========================================

app.get("/", (req, res) => { // 🔴 GET test route

    res.send("Delicious Bites Backend is running!");

});

// ==========================================
// 🔴 SIGNUP API
// ==========================================

app.post("/api/signup", asyncHandler(async (req, res) => { // POST creates an account

    const { name, email, password } = req.body || {}; // 🔴 Read frontend information

    if (
        typeof name !== "string" ||
        typeof email !== "string" ||
        typeof password !== "string" ||
        !name.trim() ||
        !email.trim() ||
        !password
    ) { // Validate required fields

        return res.status(400).json({
            message: "All fields are required"
        });

    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) { // Validate email

        return res.status(400).json({
            message: "Invalid email address"
        });

    }

    if (password.length < 8) { // Validate password length

        return res.status(400).json({
            message: "Password must contain at least 8 characters"
        });

    }

    if (Buffer.byteLength(password, "utf8") > 72) { // Prevent password truncation

        return res.status(400).json({
            message: "Password is too long"
        });

    }

    const hashedPassword = await bcrypt.hash(password, 10); // 🔴 Hash password

    try {

        const sql = `INSERT INTO users
                     (name, email, password, role)
                     VALUES (?, ?, ?, 'user')`; // 🔴 SQL INSERT

        await pool.query(sql, [
            name.trim(),
            email.trim().toLowerCase(),
            hashedPassword
        ]); // 🔴 Parameterized SQL query

        res.status(201).json({
            message: "Account created successfully"
        });

    } catch (error) {

        if (error.code === "ER_DUP_ENTRY") { // Check duplicate email

            return res.status(409).json({
                message: "Email already exists"
            });

        }

        throw error; // Forward database error

    }

}));

// ==========================================
// 🔴 LOGIN API
// ==========================================

app.post("/api/login", asyncHandler(async (req, res) => { // Login endpoint

    const { email, password } = req.body || {}; // Retrieve credentials

    if (
        typeof email !== "string" ||
        typeof password !== "string" ||
        !email.trim() ||
        !password
    ) { // Validate credentials

        return res.status(400).json({
            message: "Email and password are required"
        });

    }

    const [users] = await pool.query(
        "SELECT * FROM users WHERE email = ?",
        [email.trim().toLowerCase()]
    ); // 🔴 Retrieve matching account

    if (users.length === 0) { // Check account existence

        return res.status(401).json({
            message: "Invalid email or password"
        });

    }

    const user = users[0]; // Retrieve first matching user

    const validPassword = await bcrypt.compare(
        password,
        user.password
    ); // 🔴 Compare entered password with stored hash

    if (!validPassword) { // Reject incorrect password

        return res.status(401).json({
            message: "Invalid email or password"
        });

    }

    const token = jwt.sign( // 🔴 Generate authentication token

        {
            id: user.id, // Store user ID
            role: user.role // Store user role
        },

        process.env.JWT_SECRET, // Secret signing key

        {
            algorithm: "HS256",
            expiresIn: "2h" // Token expiration
        }

    );

    res.json({ // Return token and user information

        message: "Login successful",

        token,

        user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role
        }

    });

}));

// ==========================================
// UPLOAD IMAGE
// ==========================================

app.post("/api/upload", authenticate, isAdmin,
    upload.single("image"),
    asyncHandler(async (req, res) => { // Protected image upload route

        if (!req.file) { // Check selected image

            return res.status(400).json({
                message: "No image selected"
            });

        }

        const buffer = req.file.buffer; // Read uploaded bytes

        let extension; // Store image extension

        if (
            req.file.mimetype === "image/jpeg" &&
            buffer[0] === 0xff &&
            buffer[1] === 0xd8 &&
            buffer[2] === 0xff
        ) { // Check JPEG signature

            extension = ".jpg";

        } else if (
            req.file.mimetype === "image/png" &&
            buffer.subarray(0, 8).equals(
                Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])
            )
        ) { // Check PNG signature

            extension = ".png";

        } else if (
            req.file.mimetype === "image/webp" &&
            buffer.toString("ascii", 0, 4) === "RIFF" &&
            buffer.toString("ascii", 8, 12) === "WEBP"
        ) { // Check WEBP signature

            extension = ".webp";

        } else {

            return res.status(400).json({
                message: "Invalid image file"
            });

        }

        const filename = `food-${crypto.randomUUID()}${extension}`; // Generate unique filename

        await fs.promises.writeFile(
            path.join(uploadFolder, filename),
            buffer
        ); // Save image

        res.status(201).json({
            message: "Image uploaded successfully",
            filename,
            image: filename
        });

    })
);

// ==========================================
// FOOD VALIDATION
// ==========================================

function validateFood(body) { // Validate food information

    const { name, description, price, image } = body || {};

    if (
        typeof name !== "string" ||
        !name.trim() ||
        name.trim().length > 100 ||
        !["string", "number"].includes(typeof price) ||
        !Number.isFinite(Number(price)) ||
        Number(price) < 0.01 ||
        Number(price) > 99999999.99
    ) { // 🔴 Validate name and price

        throw requestError(400, "Invalid food name or price");

    }

    if (description != null && typeof description !== "string") {

        throw requestError(400, "Invalid description");

    }

    if (
        image &&
        (
            typeof image !== "string" ||
            !/^[a-zA-Z0-9_-]+\.(jpg|jpeg|png|webp)$/i.test(image)
        )
    ) { // Validate image filename

        throw requestError(400, "Invalid image filename");

    }

    return {
        name: name.trim(),
        description: (description || "").trim(),
        price: Number(price).toFixed(2),
        image: image || ""
    }; // Return validated information

}

// ==========================================
// 🔴 CRUD — READ
// ==========================================

app.get("/api/foods", asyncHandler(async (req, res) => {

    const [foods] = await pool.query(
        "SELECT * FROM foods ORDER BY id"
    ); // 🔴 SQL SELECT retrieves food records

    res.json(foods); // Return food records to React

}));

// ==========================================
// 🔴 CRUD — CREATE
// ==========================================

app.post("/api/foods", authenticate, isAdmin,
    asyncHandler(async (req, res) => {

        const food = validateFood(req.body); // Validate form data

        const sql = `INSERT INTO foods
                     (name, description, price, image)
                     VALUES (?, ?, ?, ?)`; // 🔴 SQL INSERT

        const [result] = await pool.query(sql, [
            food.name,
            food.description,
            food.price,
            food.image
        ]); // Execute parameterized query

        res.status(201).json({
            message: "Food added successfully",
            id: result.insertId
        });

    })
);

// ==========================================
// 🔴 CRUD — UPDATE
// ==========================================

app.put("/api/foods/:id", authenticate, isAdmin,
    asyncHandler(async (req, res) => {

        const id = Number(req.params.id); // 🔴 Retrieve ID from URL

        if (!Number.isSafeInteger(id) || id <= 0) {

            throw requestError(400, "Invalid food ID");

        }

        const food = validateFood(req.body); // Validate updated values

        const sql = `UPDATE foods
                     SET name = ?, description = ?,
                         price = ?, image = ?
                     WHERE id = ?`; // 🔴 SQL UPDATE

        const [result] = await pool.query(sql, [
            food.name,
            food.description,
            food.price,
            food.image,
            id
        ]);

        if (result.affectedRows === 0) { // Check record existence

            throw requestError(404, "Food not found");

        }

        res.json({
            message: "Food updated successfully"
        });

    })
);

// ==========================================
// 🔴 CRUD — DELETE
// ==========================================

app.delete("/api/foods/:id", authenticate, isAdmin,
    asyncHandler(async (req, res) => {

        const id = Number(req.params.id); // Retrieve food ID

        if (!Number.isSafeInteger(id) || id <= 0) {

            throw requestError(400, "Invalid food ID");

        }

        try {

            const [result] = await pool.query(
                "DELETE FROM foods WHERE id = ?",
                [id]
            ); // 🔴 SQL DELETE

            if (result.affectedRows === 0) {

                throw requestError(404, "Food not found");

            }

            res.json({
                message: "Food deleted successfully"
            });

        } catch (error) {

            if (error.code === "ER_ROW_IS_REFERENCED_2") { // 🔴 Preserve foreign key relationships

                throw requestError(
                    409,
                    "Cannot delete food linked to existing orders"
                );

            }

            throw error;

        }

    })
);

// ==========================================
// 🔴 CUSTOMER — PLACE ORDER
// ==========================================

app.post("/api/orders", authenticate, requireCustomer,
    asyncHandler(async (req, res) => {

        const { phone, address, notes, items } = req.body || {}; // Retrieve checkout data

        if (
            typeof phone !== "string" ||
            !phone.trim() ||
            phone.length > 30 ||
            typeof address !== "string" ||
            !address.trim() ||
            address.length > 255
        ) { // Validate delivery details

            throw requestError(400, "Valid phone and address are required");

        }

        if (
            notes != null &&
            (typeof notes !== "string" || notes.length > 1000)
        ) {

            throw requestError(400, "Invalid delivery notes");

        }

        if (!Array.isArray(items) || items.length === 0 || items.length > 100) {

            throw requestError(400, "Invalid or empty cart");

        }

        const ids = new Set(); // Prevent duplicate food IDs

        for (const item of items) { // Validate cart items

            if (
                !item ||
                !Number.isSafeInteger(item.food_id) ||
                item.food_id <= 0 ||
                !Number.isInteger(item.quantity) ||
                item.quantity <= 0 ||
                item.quantity > 100 ||
                ids.has(item.food_id)
            ) {

                throw requestError(400, "Invalid food or quantity");

            }

            ids.add(item.food_id);

        }

        const connection = await pool.getConnection(); // 🔴 Obtain database connection

        try {

            await connection.beginTransaction(); // 🔴 Start database transaction

            let totalCents = 0; // Initialize total price in cents

            const orderItems = []; // Store validated foods

            const sortedItems = [...items].sort(
                (a, b) => a.food_id - b.food_id
            ); // Process foods in consistent order

            for (const item of sortedItems) { // Loop through cart items

                const [foods] = await connection.query(
                    "SELECT id, price FROM foods WHERE id = ? FOR UPDATE",
                    [item.food_id]
                ); // 🔴 Retrieve actual price from MySQL

                if (!foods.length) {

                    throw requestError(404, "Food not found");

                }

                const food = foods[0]; // Retrieve selected food

                const cents = Math.round(Number(food.price) * 100); // Convert price to cents

                if (!Number.isSafeInteger(cents) || cents <= 0) {

                    throw requestError(400, "Invalid food price");

                }

                totalCents += cents * item.quantity; // 🔴 Calculate actual order total

                orderItems.push({
                    food_id: food.id,
                    quantity: item.quantity,
                    price: food.price
                }); // Store validated item

            }

            if (totalCents > 9999999999) {

                throw requestError(400, "Order total exceeds limit");

            }

            const total = (totalCents / 100).toFixed(2); // Convert total to dollars

            const [result] = await connection.query(

                `INSERT INTO orders
                 (user_id, total, status, phone, address, notes, payment_method)
                 VALUES (?, ?, ?, ?, ?, ?, ?)`, // 🔴 Create main order

                [
                    req.user.id, // Authenticated customer ID
                    total, // Calculated total
                    "Preparing", // 🔴 Start directly with Preparing
                    phone.trim(),
                    address.trim(),
                    (notes || "").trim(),
                    "Cash on Delivery"
                ]

            );

            const orderId = result.insertId; // 🔴 Retrieve newly created order ID

            for (const item of orderItems) { // Insert related food items

                await connection.query(

                    `INSERT INTO order_items
                     (order_id, food_id, quantity, price)
                     VALUES (?, ?, ?, ?)`,

                    [orderId, item.food_id, item.quantity, item.price]

                ); // 🔴 Foreign keys connect orders and foods

            }

            await connection.commit(); // 🔴 Save complete transaction

            res.status(201).json({
                message: "Order placed successfully",
                orderId,
                total,
                status: "Preparing"
            });

        } catch (error) {

            await connection.rollback(); // 🔴 Undo changes if transaction fails

            throw error;

        } finally {

            connection.release(); // Return connection to pool

        }

    })
);

// ==========================================
// 🔴 RETRIEVE RELATED ORDER ITEMS
// ==========================================

async function getOrderItems(orderId) {

    const [items] = await pool.query(

        `SELECT order_items.food_id,
                foods.name,
                order_items.quantity,
                order_items.price
         FROM order_items
         JOIN foods
         ON order_items.food_id = foods.id
         WHERE order_items.order_id = ?`, // 🔴 JOIN combines related tables

        [orderId]

    );

    return items; // Return related foods

}

// ==========================================
// CUSTOMER — GET ACTIVE ORDERS
// ==========================================

app.get("/api/my-orders", authenticate, requireCustomer,
    asyncHandler(async (req, res) => {

        const [orders] = await pool.query(

            `SELECT *
             FROM orders
             WHERE user_id = ?
             AND status IN ('Pending', 'Preparing', 'Out for delivery')
             ORDER BY id DESC`, // 🔴 Retrieve only active customer orders

            [req.user.id] // Use authenticated customer ID

        );

        for (const order of orders) {

            if (order.status === "Pending") {

                order.status = "Preparing"; // Display older pending orders as Preparing

            }

            order.items = await getOrderItems(order.id); // Attach related food items

        }

        res.json(orders); // Return active orders

    })
);

// ==========================================
// ADMIN — GET ALL ORDERS
// ==========================================

app.get("/api/admin/orders", authenticate, isAdmin,
    asyncHandler(async (req, res) => {

        const [orders] = await pool.query(

            `SELECT orders.*,
                    users.name AS customer_name,
                    users.email AS customer_email
             FROM orders
             JOIN users ON orders.user_id = users.id
             ORDER BY orders.id DESC` // 🔴 JOIN customer and order information

        );

        for (const order of orders) {

            if (order.status === "Pending") {

                order.status = "Preparing"; // Support older orders

            }

            order.items = await getOrderItems(order.id); // Retrieve food details

        }

        res.json(orders); // Send all orders to administrator

    })
);

// ==========================================
// 🔴 ADMIN — UPDATE ORDER STATUS
// ==========================================

app.put("/api/admin/orders/:id/status", authenticate, isAdmin,
    asyncHandler(async (req, res) => {

        const id = Number(req.params.id); // Retrieve order ID

        const { status } = req.body || {}; // Retrieve requested status

        if (!Number.isSafeInteger(id) || id <= 0) {

            throw requestError(400, "Invalid order ID");

        }

        if (status !== "Out for delivery" && status !== "Delivered") {

            throw requestError(400, "Invalid order status");

        }

        const previous = status === "Out for delivery"
            ? ["Preparing", "Pending"] // Allow new and older orders
            : ["Out for delivery"]; // Delivery must happen before completion

        const [result] = await pool.query(

            `UPDATE orders
             SET status = ?
             WHERE id = ? AND status IN (?)`, // 🔴 Update existing order status

            [status, id, previous]

        );

        if (result.affectedRows === 0) {

            throw requestError(409, "Invalid order transition");

        }

        res.json({
            message: "Order status updated successfully",
            orderId: id,
            status
        });

    })
);

// ==========================================
// 🔴 ADMIN STATISTICS
// ==========================================

app.get("/api/admin/stats", authenticate, isAdmin,
    asyncHandler(async (req, res) => {

        const [foods] = await pool.query(
            "SELECT COUNT(*) AS total FROM foods"
        ); // 🔴 COUNT food records

        const [customers] = await pool.query(
            "SELECT COUNT(*) AS total FROM users WHERE role = 'user'"
        ); // Count customers

        const [orders] = await pool.query(

            `SELECT
                COUNT(*) AS totalOrders,

                COALESCE(SUM(
                    status IN ('Pending', 'Preparing', 'Out for delivery')
                ), 0) AS activeOrders,

                COALESCE(SUM(
                    status = 'Delivered'
                ), 0) AS deliveredOrders,

                COALESCE(SUM(
                    CASE WHEN status = 'Delivered'
                    THEN total ELSE 0 END
                ), 0) AS totalRevenue

             FROM orders` // 🔴 COUNT and SUM calculate statistics

        );

        const stats = orders[0]; // Retrieve statistics

        res.json({

            totalFoods: Number(foods[0].total),

            totalCustomers: Number(customers[0].total),

            totalOrders: Number(stats.totalOrders),

            activeOrders: Number(stats.activeOrders),

            deliveredOrders: Number(stats.deliveredOrders),

            totalRevenue: Number(stats.totalRevenue)

        });

    })
);

// ==========================================
// ERROR HANDLING
// ==========================================

app.use((error, req, res, next) => { // 🔴 Express error middleware

    if (res.headersSent) return next(error); // Avoid duplicate responses

    if (error instanceof multer.MulterError) {

        return res.status(400).json({
            message: "Image upload failed. Maximum size is 5 MB."
        });

    }

    if (error.status && error.status < 500) {

        return res.status(error.status).json({
            message: error.message
        });

    }

    console.error(error); // Display errors in terminal

    res.status(500).json({
        message: "Server or database error"
    });

});

// ==========================================
// START SERVER
// ==========================================

app.listen(PORT, () => { // 🔴 Start Express server

    console.log(`Server running on port ${PORT}`);

});