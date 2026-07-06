const express = require("express");
const router = express.Router();
const controller = require("../controllers/ctaController");

router.get("/", controller.getCTA);
router.put("/", controller.updateCTA);

module.exports = router;