const express = require("express");
const router = express.Router();

/* ==========================================================
   CONTROLLER
========================================================== */

const {
    createDonation,
    getDonationById,
    payDonation
} = require("../controllers/donationController");

/* ==========================================================
   AUTH MIDDLEWARE
========================================================== */

const verifyToken = require("../middleware/authMiddleware");

/* ==========================================================
   DONATION ROUTES
========================================================== */

/*
    POST
    /api/donations

    Membuat donasi baru
*/

router.post(
    "/",
    verifyToken,
    createDonation
);

/*
    GET
    /api/donations/:id

    Detail donasi
*/

router.get(
    "/:id",
    verifyToken,
    getDonationById
);

/*
    PUT
    /api/donations/:id/pay

    Simulasi pembayaran
*/

router.put(
    "/:id/pay",
    verifyToken,
    payDonation
);

/* ==========================================================
   EXPORT
========================================================== */

module.exports = router;