const express = require("express");
const router = express.Router();

const donationController = require("../controllers/donationController");
const verifyToken = require("../middleware/authMiddleware");

router.post("/", verifyToken, donationController.createDonation);
router.get("/", donationController.getDonations);

module.exports = router;