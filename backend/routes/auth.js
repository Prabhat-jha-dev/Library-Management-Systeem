import express from "express";
import User from "../models/User.js";
import bcrypt from "bcrypt";
import { isDatabaseConnected } from "../utils/db.js";
import { addDemoMember, demoCredentials, findDemoUserForSignin } from "../data/demoData.js";

const router = express.Router();

/* User Registration */
router.post("/register", async (req, res) => {
  if (!isDatabaseConnected()) {
    const user = addDemoMember({ ...req.body, isAdmin: false });
    return res.status(200).json(user);
  }

  try {
    /* Salting and Hashing the Password */
    const salt = await bcrypt.genSalt(10);
    const hashedPass = await bcrypt.hash(req.body.password, salt);

    /* Create a new user */
    const newuser = await new User({
      userType: req.body.userType,
      userFullName: req.body.userFullName,
      admissionId: req.body.admissionId,
      employeeId: req.body.employeeId,
      age: req.body.age,
      dob: req.body.dob,
      gender: req.body.gender,
      address: req.body.address,
      mobileNumber: req.body.mobileNumber,
      email: req.body.email,
      password: hashedPass,
      isAdmin: false,
    });

    /* Save User and Return */
    const user = await newuser.save();
    res.status(200).json(user);
  } catch (err) {
    return res.status(500).json({ message: "Registration failed", error: err?.message || err });
  }
});

/* User Login */
router.post("/signin", async (req, res) => {
  if (!isDatabaseConnected()) {
    const demoUser = findDemoUserForSignin(req.body);
    if (!demoUser) {
      return res.status(401).json({
        message: "Invalid credentials for demo mode",
        demoCredentials,
      });
    }
    return res.status(200).json(demoUser);
  }

  try {
    const user = req.body.admissionId
      ? await User.findOne({
          admissionId: req.body.admissionId,
        })
      : await User.findOne({
          employeeId: req.body.employeeId,
        });

    if (!user) {
      return res.status(404).json("User not found");
    }

    const validPass = await bcrypt.compare(req.body.password, user.password);
    if (!validPass) {
      return res.status(400).json("Wrong Password");
    }

    const { password, ...safeUser } = user._doc;

    // Safety net: student/admission accounts must never be admin accounts.
    if ((safeUser.userType === "Student" || safeUser.admissionId) && safeUser.isAdmin) {
      safeUser.isAdmin = false;
      await User.findByIdAndUpdate(user._id, { $set: { isAdmin: false } });
    }

    return res.status(200).json(safeUser);
  } catch (err) {
    return res.status(500).json({ message: "Signin failed", error: err?.message || err });
  }
});

export default router;
