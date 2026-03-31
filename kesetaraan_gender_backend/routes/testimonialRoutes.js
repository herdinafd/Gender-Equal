const express = require("express");
const router = express.Router();

const testimonialController = require("../controllers/testimonialController");
const verifyToken = require("../middleware/authMiddleware");

router.post("/", verifyToken, testimonialController.createTestimonial);
router.get("/", testimonialController.getTestimonials);

module.exports = router;