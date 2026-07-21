const express = require("express");
const router = express.Router();

const {
  loginAdmin,
  getContacts,
} = require("../controllers/adminController");

router.post("/login", loginAdmin);

router.get("/contacts", getContacts);

module.exports = router;