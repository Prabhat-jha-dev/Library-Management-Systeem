import express from "express";
import BookCategory from "../models/BookCategory.js";
import { isDatabaseConnected } from "../utils/db.js";
import { addDemoCategory, listDemoCategories } from "../data/demoData.js";

const router = express.Router();

router.get("/allcategories", async (req, res) => {
  if (!isDatabaseConnected()) {
    return res.status(200).json(listDemoCategories());
  }

  try {
    const categories = await BookCategory.find({});
    res.status(200).json(categories);
  } catch (err) {
    return res.status(504).json(err);
  }
});

router.post("/addcategory", async (req, res) => {
  if (!isDatabaseConnected()) {
    const category = addDemoCategory(req.body.categoryName);
    return res.status(200).json(category);
  }

  try {
    const newcategory = await new BookCategory({
      categoryName: req.body.categoryName,
    });
    const category = await newcategory.save();
    res.status(200).json(category);
  } catch (err) {
    return res.status(504).json(err);
  }
});

export default router;
