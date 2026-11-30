
const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();

const Item = require("../models/Item.js");

const {
  verifyToken,
  verifyAdmin
} = require("../middleware/authMiddleware");

// GET: Retrieve all items (public browsing)
router.get("/", async (req, res) => {
  try {
    const items = await Item.find().sort({ createdAt: -1 });

    res.status(200).json(items);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

// GET: Retrieve items reported by logged-in student
router.get("/my-items", verifyToken, async (req, res) => {
  try {
    const items = await Item.find({
      reportedBy: req.user.id
    }).sort({ createdAt: -1 });

    res.status(200).json(items);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

// POST: Add a new item
router.post("/", verifyToken, async (req, res) => {
  try {
    const {
      name,
      type,
      category,
      description,
      location,
      date,
      image
    } = req.body;

    const newItem = new Item({
      name,
      type,
      category,
      description,
      location,
      date,
      image: image || "",
      reportedBy: req.user.id
    });

    const savedItem = await newItem.save();

    res.status(201).json({
      message: "Item added successfully",
      item: savedItem
    });
  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
});

// GET: Retrieve one item by ID
router.get("/:id", async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: "Invalid item ID"
      });
    }

    const item = await Item.findById(req.params.id);

    if (!item) {
      return res.status(404).json({
        message: "Item not found"
      });
    }

    res.status(200).json(item);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

// PUT: Update an item (owner or admin only)
router.put("/:id", verifyToken, async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: "Invalid item ID"
      });
    }

    const item = await Item.findById(req.params.id);

    if (!item) {
      return res.status(404).json({
        message: "Item not found"
      });
    }

    const isOwner = item.reportedBy &&
      item.reportedBy.toString() === req.user.id;

    const isAdmin = req.user.role === "admin";

    if (!isOwner && !isAdmin) {
      return res.status(403).json({
        message: "You cannot update this item"
      });
    }

    const allowedFields = [
      "name",
      "type",
      "category",
      "description",
      "location",
      "date",
      "image"
    ];

    allowedFields.forEach(field => {
      if (req.body[field] !== undefined) {
        item[field] = req.body[field];
      }
    });

    // Only admins can change item status
    if (isAdmin && req.body.status !== undefined) {
      item.status = req.body.status;
    }

    const updatedItem = await item.save();

    res.status(200).json({
      message: "Item updated successfully",
      item: updatedItem
    });
  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
});

// DELETE: Delete an item (owner or admin only)
router.delete("/:id", verifyToken, async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: "Invalid item ID"
      });
    }

    const item = await Item.findById(req.params.id);

    if (!item) {
      return res.status(404).json({
        message: "Item not found"
      });
    }

    const isOwner = item.reportedBy &&
      item.reportedBy.toString() === req.user.id;

    const isAdmin = req.user.role === "admin";

    if (!isOwner && !isAdmin) {
      return res.status(403).json({
        message: "You cannot delete this item"
      });
    }

    await Item.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Item deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

module.exports = router;
