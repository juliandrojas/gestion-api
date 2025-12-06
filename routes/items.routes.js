const express = require("express");
const {
  getItems,
  getItemById,
  createItem,
  deleteItem,
} = require("../controllers/items.controller");
const auth = require("../middleware/auth");
const authorize = require("../middleware/roles");
const router = express.Router();

router.get("/", auth, getItems);
router.get("/:id", auth, getItemById);
router.post("/", auth, authorize("admin"), createItem);
router.delete("/:id", auth, authorize("admin"), deleteItem);

module.exports = router;
