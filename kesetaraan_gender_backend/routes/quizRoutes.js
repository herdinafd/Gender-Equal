const express = require("express");
const router = express.Router();
const controller = require("../controllers/quizController");

router.post("/", controller.saveResult);
router.get("/:user_id", controller.getUserResult);

module.exports = router;