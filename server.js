
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import bookRoutes from "./routes/books.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB and reuse the connection
let dbConnection;

const connectDB = () => {
    if (!dbConnection) {
        dbConnection = mongoose.connect(process.env.MONGO_URI);
    }
    return dbConnection;
};

// Middleware to read JSON
app.use(express.json());

// Middleware to log requests
app.use((req, res, next) => {
    console.log(
        `${req.method} ${req.originalUrl} - ${new Date().toLocaleString()}`
    );
    next();
});

// Connect to database before processing API requests
app.use(async (req, res, next) => {
    try {
        await connectDB();
        next();
    } catch (error) {
        next(error);
    }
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

// Global error handler
app.use((err, req, res, next) => {
    console.error(err);

    if (
        err.name === "ValidationError" ||
        err.name === "CastError" ||
        err.status === 400
    ) {
        return res.status(400).json({
            message: err.message
        });
    }

    res.status(500).json({
        message: "Internal server error"
    });
});

// Local development server
if (process.env.NODE_ENV !== "production") {
    connectDB()
        .then(() => {
            console.log("MongoDB connected successfully");

            app.listen(PORT, () => {
                console.log(`Server running on http://localhost:${PORT}`);
            });
        })
        .catch((error) => {
            console.error("MongoDB connection failed:", error.message);
        });
}

// Export Express app for Vercel
export default app;
