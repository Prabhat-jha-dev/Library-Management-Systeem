import express from "express";
import User from "../models/User.js";
import bcrypt from "bcrypt";
import { isDatabaseConnected } from "../utils/db.js";
import {
    getDemoMemberById,
    listDemoMembers,
    moveDemoTransactionToActive,
    moveDemoTransactionToPrev,
    updateDemoUser,
} from "../data/demoData.js";

const router = express.Router()

const sanitizeUserUpdatePayload = (payload = {}) => {
    const cleaned = { ...payload }
    delete cleaned.isAdmin
    delete cleaned.userId
    delete cleaned._id
    delete cleaned.activeTransactions
    delete cleaned.prevTransactions
    delete cleaned.createdAt
    delete cleaned.updatedAt
    return cleaned
}

/* Getting user by id */
router.get("/getuser/:id", async (req, res) => {
    if (!isDatabaseConnected()) {
        const user = getDemoMemberById(req.params.id);
        if (!user) {
            return res.status(404).json("User not found");
        }
        return res.status(200).json(user);
    }

    try {
        const user = await User.findById(req.params.id).populate("activeTransactions").populate("prevTransactions")
        const { password, updatedAt, ...other } = user._doc;
        res.status(200).json(other);
    } 
    catch (err) {
        return res.status(500).json(err);
    }
})

/* Getting all members in the library */
router.get("/allmembers", async (req,res)=>{
    if (!isDatabaseConnected()) {
        return res.status(200).json(listDemoMembers());
    }

    try{
        const users = await User.find({}).populate("activeTransactions").populate("prevTransactions").sort({_id:-1})
        res.status(200).json(users)
    }
    catch(err){
        return res.status(500).json(err);
    }
})

/* Update user by id */
router.put("/updateuser/:id", async (req, res) => {
    const safeUpdateBody = sanitizeUserUpdatePayload(req.body)

    if (!isDatabaseConnected()) {
        const updated = updateDemoUser(req.params.id, safeUpdateBody);
        if (!updated) {
            return res.status(404).json("User not found");
        }
        return res.status(200).json("Account has been updated");
    }

    if (req.body.userId === req.params.id || req.body.isAdmin) {
        if (safeUpdateBody.password) {
            try {
                const salt = await bcrypt.genSalt(10);
                safeUpdateBody.password = await bcrypt.hash(safeUpdateBody.password, salt);
            } catch (err) {
                return res.status(500).json(err);
            }
        }
        try {
            await User.findByIdAndUpdate(req.params.id, {
                $set: safeUpdateBody,
            });
            res.status(200).json("Account has been updated");
        } catch (err) {
            return res.status(500).json(err);
        }
    }
    else {
        return res.status(403).json("You can update only your account!");
    }
})

/* Adding transaction to active transactions list */
router.put("/:id/move-to-activetransactions" , async (req,res)=>{
    if (!isDatabaseConnected()) {
        const moved = moveDemoTransactionToActive(req.params.id, req.body.userId);
        if (!moved) {
            return res.status(404).json("User not found");
        }
        return res.status(200).json("Added to Active Transaction");
    }

    if(req.body.isAdmin){
        try{
            const user = await User.findById(req.body.userId);
            await user.updateOne({$push:{activeTransactions:req.params.id}})
            res.status(200).json("Added to Active Transaction")
        }
        catch(err){
            res.status(500).json(err)
        }
    }
    else{
        res.status(403).json("Only Admin can add a transaction")
    }
})

/* Adding transaction to previous transactions list and removing from active transactions list */
router.put("/:id/move-to-prevtransactions", async (req,res)=>{
    if (!isDatabaseConnected()) {
        const moved = moveDemoTransactionToPrev(req.params.id, req.body.userId);
        if (!moved) {
            return res.status(404).json("User not found");
        }
        return res.status(200).json("Added to Prev transaction Transaction");
    }

    if(req.body.isAdmin){
        try{
            const user = await User.findById(req.body.userId);
            await user.updateOne({$pull:{activeTransactions:req.params.id}})
            await user.updateOne({$push:{prevTransactions:req.params.id}})
            res.status(200).json("Added to Prev transaction Transaction")
        }
        catch(err){
            res.status(500).json(err)
        }
    }
    else{
        res.status(403).json("Only Admin can do this")
    }
})

/* Delete user by id */
router.delete("/deleteuser/:id", async (req, res) => {
    if (req.body.userId === req.params.id || req.body.isAdmin) {
        try {
            await User.findByIdAndDelete(req.params.id);
            res.status(200).json("Account has been deleted");
        } catch (err) {
            return res.status(500).json(err);
        }
    } else {
        return res.status(403).json("You can delete only your account!");
    }
})

export default router