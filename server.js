
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import bookRoutes from "./routes/books.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware to read JSON data
app.use(express.json());

// Middleware to log every request
app.use((req, res, next) => {
    console.log(
        `${req.method} ${req.originalUrl} - ${new Date().toLocaleString()}`
    );
    next();
});

// Welcome route
app.get("/", (req, res) => {
    res.status(200).json({
        message: "Welcome to Online Bookstore Management API"
    });
});

// Book routes
app.use("/api/books", bookRoutes);

// Handle invalid routes
app.use((req, res) => {
    res.status(404).json({
        message: "Route not found"
    });
});

// Global error-handling middleware
app.use((err, req, res, next) => {
    console.error(err);

    if (err.name === "ValidationError" || err.name === "CastError") {
        return res.status(400).json({
            message: err.message
        });
    }

    res.status(500).json({
        message: "Internal server error"
    });
});

// Connect MongoDB and start server
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected successfully");

        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        });
    })
    .catch((error) => {
        console.error("MongoDB connection failed:", error.message);
    });
