const express = require("express");
const router = express.Router();

const testimonialController = require("../controllers/testimonialController");

const verifyToken = require("../middleware/authMiddleware");

/* =========================
   ROUTES
========================= */

// User kirim cerita (HARUS LOGIN)
router.post(
  "/",
  verifyToken,
  testimonialController.createTestimonial
);

// Ambil semua testimonial (PUBLIC)
router.get(
  "/",
  testimonialController.getTestimonial
);

module.exports = router;