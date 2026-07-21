const express = require("express");

const router = express.Router();

const {
  saveContact,
  getContacts,
  deleteContacts,
} = require("../controllers/contactController");

router.post("/", saveContact);

const protectAdmin = require("../middleware/authMiddleware");

router.get("/", protectAdmin, getContacts);
router.delete("/:id", protectAdmin, deleteContacts);
module.exports = router;