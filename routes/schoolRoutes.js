const express = require("express");
const router = express.Router();

const {
  addSchool,
  listSchools
} = require("../controllers/schoolController");

// Add school
router.post("/addSchool", addSchool);

// List schools
router.get("/listSchools", listSchools);

module.exports = router;