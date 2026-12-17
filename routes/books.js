
import express from "express";
import mongoose from "mongoose";
import Book from "../models/Book.js";

const router = express.Router();


// GET: Retrieve all books with search and pagination
router.get("/", async (req, res, next) => {
    try {
        const { author, genre } = req.query;

        const page = Math.max(1, parseInt(req.query.page) || 1);
        const limit = Math.min(100, Math.max(1, parseInt(req.query.limit) || 10));

        const filter = {};

        if (author) {
            filter.author = { $regex: author, $options: "i" };
        }

        if (genre) {
            filter.genre = { $regex: genre, $options: "i" };
        }

        const totalBooks = await Book.countDocuments(filter);

        const books = await Book.find(filter)
            .skip((page - 1) * limit)
            .limit(limit);

        res.status(200).json({
            totalBooks,
            currentPage: page,
            totalPages: Math.ceil(totalBooks / limit),
            books
        });

    } catch (error) {
        next(error);
    }
});


// GET: Retrieve a book by ID
router.get("/:id", async (req, res, next) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: "Invalid book ID"
            });
        }

        const book = await Book.findById(req.params.id);

        if (!book) {
            return res.status(404).json({
                message: "Book not found"
            });
        }

        res.status(200).json(book);
    } catch (error) {
        next(error);
    }
});

// POST: Add a new book
router.post("/", async (req, res, next) => {
    try {
        const { title, author, genre, price, publishedDate, inStock } = req.body;

        if (!title || !author || price === undefined || price === null || price === "") {
            return res.status(400).json({
                message: "Title, author, and price are required"
            });
        }

        const book = await Book.create({
            title,
            author,
            genre,
            price,
            publishedDate,
            inStock
        });

        res.status(201).json({
            message: "Book added successfully",
            book
        });
    } catch (error) {
        next(error);
    }
});

// PUT: Update a book
router.put("/:id", async (req, res, next) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: "Invalid book ID"
            });
        }

        const { title, author, genre, price, publishedDate, inStock } = req.body;

        if (!title || !author || price === undefined || price === null || price === "") {
            return res.status(400).json({
                message: "Title, author, and price are required"
            });
        }

        const book = await Book.findByIdAndUpdate(
            req.params.id,
            { title, author, genre, price, publishedDate, inStock },
            { new: true, runValidators: true }
        );

        if (!book) {
            return res.status(404).json({
                message: "Book not found"
            });
        }

        res.status(200).json({
            message: "Book updated successfully",
            book
        });
    } catch (error) {
        next(error);
    }
});

// DELETE: Remove a book
router.delete("/:id", async (req, res, next) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: "Invalid book ID"
            });
        }

        const book = await Book.findByIdAndDelete(req.params.id);

        if (!book) {
            return res.status(404).json({
                message: "Book not found"
            });
        }

        res.status(200).json({
            message: "Book deleted successfully"
        });
    } catch (error) {
        next(error);
    }
});

export default router;
