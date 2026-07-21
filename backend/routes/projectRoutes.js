const express = require("express");

const router = express.Router();

const { saveProject } = require("../controllers/projectController");

router.post("/", saveProject);

module.exports = router;