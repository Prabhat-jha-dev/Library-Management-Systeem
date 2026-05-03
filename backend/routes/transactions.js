import express from "express"
import Book from "../models/Book.js"
import BookTransaction from "../models/BookTransaction.js"
import User from "../models/User.js"
import { isDatabaseConnected } from "../utils/db.js"
import {
    addDemoTransaction,
    getDemoBookById,
    getDemoMemberById,
    getDemoTransactionById,
    listDemoTransactions,
    removeDemoTransaction,
    updateDemoBook,
    updateDemoTransaction,
} from "../data/demoData.js"

const router = express.Router()

router.post("/add-transaction", async (req, res) => {
    if (!isDatabaseConnected()) {
        if (req.body.isAdmin !== true) {
            return res.status(500).json("You are not allowed to add a Transaction")
        }

        const member = getDemoMemberById(req.body.borrowerId)
        if (!member) {
            return res.status(404).json("Member not found")
        }

        const activeTransactions = (member.activeTransactions || []).filter(
            (tx) => tx && tx.transactionStatus === "Active"
        )
        const issuedCount = activeTransactions.filter((tx) => tx.transactionType === "Issued").length
        const reservedCount = activeTransactions.filter((tx) => tx.transactionType === "Reserved").length

        if (req.body.transactionType === "Issued" && issuedCount >= 2) {
            return res.status(400).json("A member can keep only 2 active issued books at a time")
        }
        if (req.body.transactionType === "Reserved" && reservedCount >= 1) {
            return res.status(400).json("A member can keep only 1 reserved book at a time")
        }

        const transaction = addDemoTransaction(req.body)
        return res.status(200).json(transaction)
    }

    try {
        if (req.body.isAdmin === true) {
            const member = await User.findById(req.body.borrowerId)
            if (!member) {
                return res.status(404).json("Member not found")
            }

            const [issuedCount, reservedCount] = await Promise.all([
                BookTransaction.countDocuments({
                    borrowerId: req.body.borrowerId,
                    transactionStatus: "Active",
                    transactionType: "Issued",
                }),
                BookTransaction.countDocuments({
                    borrowerId: req.body.borrowerId,
                    transactionStatus: "Active",
                    transactionType: "Reserved",
                }),
            ])

            if (req.body.transactionType === "Issued" && issuedCount >= 2) {
                return res.status(400).json("A member can keep only 2 active issued books at a time")
            }
            if (req.body.transactionType === "Reserved" && reservedCount >= 1) {
                return res.status(400).json("A member can keep only 1 reserved book at a time")
            }

            const newtransaction = await new BookTransaction({
                bookId: req.body.bookId,
                borrowerId: req.body.borrowerId,
                bookName: req.body.bookName,
                borrowerName: req.body.borrowerName,
                transactionType: req.body.transactionType,
                fromDate: req.body.fromDate,
                toDate: req.body.toDate
            })
            const transaction = await newtransaction.save()
            const book = await Book.findById(req.body.bookId)
            if (!book) {
                return res.status(404).json("Book not found")
            }
            await book.updateOne({ $push: { transactions: transaction._id } })
            res.status(200).json(transaction)
        }
        else if (req.body.isAdmin === false) {
            res.status(500).json("You are not allowed to add a Transaction")
        }
    }
    catch (err) {
        res.status(504).json(err)
    }
})

router.get("/all-transactions", async (req, res) => {
    if (!isDatabaseConnected()) {
        return res.status(200).json(listDemoTransactions())
    }

    try {
        const transactions = await BookTransaction.find({}).sort({ _id: -1 })
        res.status(200).json(transactions)
    }
    catch (err) {
        return res.status(504).json(err)
    }
})

router.put("/update-transaction/:id", async (req, res) => {
    if (!isDatabaseConnected()) {
        if (!req.body.isAdmin) {
            return res.status(403).json("You are not allowed to update a Transaction")
        }
        const updated = updateDemoTransaction(req.params.id, req.body)
        if (!updated) {
            return res.status(404).json("Transaction not found")
        }
        return res.status(200).json("Transaction details updated successfully")
    }

    try {
        if (req.body.isAdmin) {
            await BookTransaction.findByIdAndUpdate(req.params.id, {
                $set: req.body,
            });
            res.status(200).json("Transaction details updated successfully");
        }
    }
    catch (err) {
        res.status(504).json(err)
    }
})

router.put("/cancel-reservation/:id", async (req, res) => {
    const { userId, isAdmin } = req.body

    if (!userId) {
        return res.status(400).json("User id is required")
    }

    if (!isDatabaseConnected()) {
        const transaction = getDemoTransactionById(req.params.id)
        if (!transaction) {
            return res.status(404).json("Transaction not found")
        }
        if (transaction.transactionType !== "Reserved" || transaction.transactionStatus !== "Active") {
            return res.status(400).json("Only active reservations can be cancelled")
        }
        if (!isAdmin && transaction.borrowerId !== userId) {
            return res.status(403).json("You can cancel only your own reservation")
        }

        const book = getDemoBookById(transaction.bookId)
        if (book) {
            updateDemoBook(book._id, {
                bookCountAvailable: Number(book.bookCountAvailable || 0) + 1,
            })
        }

        removeDemoTransaction(transaction._id)
        return res.status(200).json("Reservation cancelled successfully")
    }

    try {
        const transaction = await BookTransaction.findById(req.params.id)
        if (!transaction) {
            return res.status(404).json("Transaction not found")
        }
        if (transaction.transactionType !== "Reserved" || transaction.transactionStatus !== "Active") {
            return res.status(400).json("Only active reservations can be cancelled")
        }
        if (!isAdmin && transaction.borrowerId !== userId) {
            return res.status(403).json("You can cancel only your own reservation")
        }

        await BookTransaction.findByIdAndDelete(transaction._id)

        const book = await Book.findById(transaction.bookId)
        if (book) {
            await book.updateOne({
                $pull: { transactions: transaction._id },
                $inc: { bookCountAvailable: 1 },
            })
        }

        const borrower = await User.findById(transaction.borrowerId)
        if (borrower) {
            await borrower.updateOne({
                $pull: { activeTransactions: transaction._id },
            })
        }

        return res.status(200).json("Reservation cancelled successfully")
    }
    catch (err) {
        return res.status(500).json(err?.message || err)
    }
})

router.delete("/remove-transaction/:id", async (req, res) => {
    if (!isDatabaseConnected()) {
        if (!req.body.isAdmin) {
            return res.status(403).json("You dont have permission to delete a book!")
        }
        const removed = removeDemoTransaction(req.params.id)
        if (!removed) {
            return res.status(404).json("Transaction not found")
        }
        return res.status(200).json("Transaction deleted successfully")
    }

    if (req.body.isAdmin) {
        try {
            const data = await BookTransaction.findByIdAndDelete(req.params.id);
            if (!data) {
                return res.status(404).json("Transaction not found")
            }
            const book = await Book.findById(data.bookId)
            if (book) {
                await book.updateOne({ $pull: { transactions: req.params.id } })
            }
            res.status(200).json("Transaction deleted successfully");
        } catch (err) {
            return res.status(504).json(err);
        }
    } else {
        return res.status(403).json("You dont have permission to delete a book!");
    }
})

export default router