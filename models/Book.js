
import mongoose from "mongoose";

const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },

    author: {
        type: String,
        required: true,
        trim: true
    },

    genre: {
        type: String,
        trim: true
    },

    price: {
        type: Number,
        required: true,
        min: 0
    },

    publishedDate: {
        type: Date
    },

    inStock: {
        type: Boolean,
        default: true
    }
});

const Book = mongoose.model("Book", bookSchema);

export default Book;
