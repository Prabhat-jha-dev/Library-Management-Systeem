import express from "express"
import Book from "../models/Book.js"
import BookCategory from "../models/BookCategory.js"
import User from "../models/User.js"
import BookTransaction from "../models/BookTransaction.js"
import { isDatabaseConnected } from "../utils/db.js"
import {
    addDemoBook,
    addDemoTransaction,
    getDemoMemberById,
    getDemoBookById,
    getDemoBooksByCategory,
    listDemoBooks,
    moveDemoTransactionToActive,
    removeDemoBook,
    updateDemoBook,
} from "../data/demoData.js"

const router = express.Router()

/* Get all books in the db */
router.get("/allbooks", async (req, res) => {
    if (!isDatabaseConnected()) {
        return res.status(200).json(listDemoBooks())
    }

    try {
        const books = await Book.find({}).populate("transactions").sort({ _id: -1 })
        res.status(200).json(books)
    }
    catch (err) {
        return res.status(504).json(err);
    }
})

/* Get Book by book Id */
router.get("/getbook/:id", async (req, res) => {
    if (!isDatabaseConnected()) {
        const book = getDemoBookById(req.params.id)
        if (!book) {
            return res.status(404).json("Book not found")
        }
        return res.status(200).json(book)
    }

    try {
        const book = await Book.findById(req.params.id).populate("transactions")
        res.status(200).json(book)
    }
    catch (err) {
        return res.status(500).json(err)
    }
})

/* Get books by category name*/
router.get("/", async (req, res) => {
    const category = req.query.category
    if (!isDatabaseConnected()) {
        const books = getDemoBooksByCategory(category)
        if (!books) {
            return res.status(404).json("Category not found")
        }
        return res.status(200).json(books)
    }

    try {
        const books = await BookCategory.findOne({ categoryName: category }).populate("books")
        res.status(200).json(books)
    }
    catch (err) {
        return res.status(504).json(err)
    }
})

/* Adding book */
router.post("/addbook", async (req, res) => {
    const normalizedName = (req.body.bookName || "").trim()
    const normalizedAuthor = (req.body.author || "").trim()

    if (!normalizedName || !normalizedAuthor) {
        return res.status(400).json("Book name and author are required")
    }

    if (!isDatabaseConnected()) {
        if (!req.body.isAdmin) {
            return res.status(403).json("You dont have permission to delete a book!")
        }

        const duplicateDemoBook = listDemoBooks().find((book) => (
            (book.bookName || "").trim().toLowerCase() === normalizedName.toLowerCase() &&
            (book.author || "").trim().toLowerCase() === normalizedAuthor.toLowerCase()
        ))
        if (duplicateDemoBook) {
            return res.status(409).json("This book already exists in the catalog")
        }

        const book = addDemoBook(req.body)
        return res.status(200).json(book)
    }

    if (req.body.isAdmin) {
        try {
            const duplicateBook = await Book.findOne({
                bookName: { $regex: `^${normalizedName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`, $options: "i" },
                author: { $regex: `^${normalizedAuthor.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`, $options: "i" },
            })

            if (duplicateBook) {
                return res.status(409).json("This book already exists in the catalog")
            }

            const newbook = await new Book({
                bookName: normalizedName,
                alternateTitle: "",
                author: normalizedAuthor,
                bookCountAvailable: req.body.bookCountAvailable,
                language: req.body.language,
                publisher: req.body.publisher,
                coverImage: req.body.coverImage,
                bookStatus: req.body.bookStatus,
                categories: req.body.categories
            })
            const book = await newbook.save()
            await BookCategory.updateMany({ '_id': book.categories }, { $push: { books: book._id } });
            res.status(200).json(book)
        }
        catch (err) {
            res.status(504).json(err)
        }
    }
    else {
        return res.status(403).json("You dont have permission to delete a book!");
    }
})

/* Addding book */
router.put("/updatebook/:id", async (req, res) => {
    if (!isDatabaseConnected()) {
        if (!req.body.isAdmin) {
            return res.status(403).json("You dont have permission to delete a book!")
        }
        const book = updateDemoBook(req.params.id, req.body)
        if (!book) {
            return res.status(404).json("Book not found")
        }
        return res.status(200).json("Book details updated successfully")
    }

    if (req.body.isAdmin) {
        try {
            await Book.findByIdAndUpdate(req.params.id, {
                $set: req.body,
            });
            res.status(200).json("Book details updated successfully");
        }
        catch (err) {
            res.status(504).json(err);
        }
    }
    else {
        return res.status(403).json("You dont have permission to delete a book!");
    }
})

/* Remove book  */
router.delete("/removebook/:id", async (req, res) => {
    if (!isDatabaseConnected()) {
        if (!req.body.isAdmin) {
            return res.status(403).json("You dont have permission to delete a book!")
        }
        const removed = removeDemoBook(req.params.id)
        if (!removed) {
            return res.status(404).json("Book not found")
        }
        return res.status(200).json("Book has been deleted")
    }

    if (req.body.isAdmin) {
        try {
            const _id = req.params.id
            const book = await Book.findOne({ _id })
            await book.remove()
            await BookCategory.updateMany({ '_id': book.categories }, { $pull: { books: book._id } });
            res.status(200).json("Book has been deleted");
        } catch (err) {
            return res.status(504).json(err);
        }
    } else {
        return res.status(403).json("You dont have permission to delete a book!");
    }
})

/* Member requests a book from catalog */
router.post("/request-book/:id", async (req, res) => {
    const { borrowerId, borrowerName } = req.body

    if (!borrowerId || !borrowerName) {
        return res.status(400).json("Borrower details are required")
    }

    if (!isDatabaseConnected()) {
        const book = getDemoBookById(req.params.id)
        const member = getDemoMemberById(borrowerId)

        if (!book || !member) {
            return res.status(404).json("Book or member not found")
        }
        if (book.bookCountAvailable <= 0) {
            return res.status(400).json("Book is currently unavailable")
        }
        const activeTransactions = (member.activeTransactions || []).filter(
            (tx) => tx && tx.transactionStatus === "Active"
        )
        const issuedCount = activeTransactions.filter((tx) => tx.transactionType === "Issued").length
        const reservedCount = activeTransactions.filter((tx) => tx.transactionType === "Reserved").length
        if (reservedCount >= 1) {
            return res.status(400).json("A member can keep only 1 reserved book at a time")
        }
        if (issuedCount >= 2) {
            return res.status(400).json("A member can keep only 2 active issued books at a time")
        }
        if ((member.activeTransactions || []).some((tx) => tx.bookId === book._id && tx.transactionStatus === "Active")) {
            return res.status(400).json("You already have this book in active reservations")
        }

        const now = new Date()
        const dueDate = new Date()
        dueDate.setDate(now.getDate() + 7)

        const toMmDdYyyy = (value) => {
            const month = `${value.getMonth() + 1}`.padStart(2, "0")
            const day = `${value.getDate()}`.padStart(2, "0")
            const year = value.getFullYear()
            return `${month}/${day}/${year}`
        }

        const transaction = addDemoTransaction({
            bookId: book._id,
            borrowerId,
            borrowerName,
            bookName: book.bookName,
            transactionType: "Reserved",
            fromDate: toMmDdYyyy(now),
            toDate: toMmDdYyyy(dueDate),
            isAdmin: false,
        })

        updateDemoBook(book._id, { bookCountAvailable: book.bookCountAvailable - 1 })
        moveDemoTransactionToActive(transaction._id, borrowerId)

        return res.status(200).json(transaction)
    }

    try {
        const book = await Book.findById(req.params.id)
        const member = await User.findById(borrowerId)

        if (!book || !member) {
            return res.status(404).json("Book or member not found")
        }
        if (book.bookCountAvailable <= 0) {
            return res.status(400).json("Book is currently unavailable")
        }
        const [issuedCount, reservedCount] = await Promise.all([
            BookTransaction.countDocuments({
                borrowerId,
                transactionStatus: "Active",
                transactionType: "Issued",
            }),
            BookTransaction.countDocuments({
                borrowerId,
                transactionStatus: "Active",
                transactionType: "Reserved",
            }),
        ])

        if (reservedCount >= 1) {
            return res.status(400).json("A member can keep only 1 reserved book at a time")
        }
        if (issuedCount >= 2) {
            return res.status(400).json("A member can keep only 2 active issued books at a time")
        }

        const hasSameBookActive = await BookTransaction.exists({
            borrowerId,
            bookId: book._id,
            transactionStatus: "Active",
        })
        if (hasSameBookActive) {
            return res.status(400).json("You already have this book in active reservations")
        }

        const now = new Date()
        const dueDate = new Date()
        dueDate.setDate(now.getDate() + 7)

        const toMmDdYyyy = (value) => {
            const month = `${value.getMonth() + 1}`.padStart(2, "0")
            const day = `${value.getDate()}`.padStart(2, "0")
            const year = value.getFullYear()
            return `${month}/${day}/${year}`
        }

        const newTransaction = new BookTransaction({
            bookId: book._id,
            borrowerId,
            bookName: book.bookName,
            borrowerName,
            transactionType: "Reserved",
            fromDate: toMmDdYyyy(now),
            toDate: toMmDdYyyy(dueDate),
        })

        const transaction = await newTransaction.save()
        await book.updateOne({
            $push: { transactions: transaction._id },
            $inc: { bookCountAvailable: -1 },
        })
        await member.updateOne({ $push: { activeTransactions: transaction._id } })

        return res.status(200).json(transaction)
    }
    catch (err) {
        return res.status(500).json(err?.message || err)
    }
})

export default router