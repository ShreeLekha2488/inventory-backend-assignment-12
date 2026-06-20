const express = require("express");
const router = express.Router();

const validateItem = require("../middleware/validation");

const {
  getItems,
  getItem,
  addItem,
  updateItem,
  deleteItem
} = require("../controllers/inventoryController");

router.get("/", getItems);
router.get("/:id", getItem);
router.post("/", validateItem, addItem);
router.put("/:id", validateItem, updateItem);
router.delete("/:id", deleteItem);

module.exports = router;