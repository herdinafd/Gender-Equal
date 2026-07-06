const express = require("express");

const router = express.Router();

const {
  getProgram,
  createProgram,
  updateProgram,
  deleteProgram,
} = require("../controllers/programController");

router.get("/", getProgram);

router.post("/", createProgram);

router.put("/:id", updateProgram);

router.delete("/:id", deleteProgram);

module.exports = router;