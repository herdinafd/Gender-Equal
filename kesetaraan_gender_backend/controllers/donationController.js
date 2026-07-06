const db = require("../config/db");

/* ==========================================================
   GENERATE DONATION CODE
========================================================== */

const generateDonationCode = () => {

    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(
        now.getMonth() + 1
    ).padStart(2, "0");

    const dd = String(
        now.getDate()
    ).padStart(2, "0");

    const random = Math.floor(
        1000 + Math.random() * 9000
    );

    return `DN-${yyyy}${mm}${dd}-${random}`;

};

/* ==========================================================
   CREATE DONATION
   POST /api/donations
========================================================== */

exports.createDonation = (req, res) => {

    try {
        const userId = req.user.id;
        const {
            amount,
            payment_method
        } = req.body;

        if (!amount || !payment_method) {
            return res.status(400).json({
                success: false,
                message:
                    "Nominal dan metode pembayaran wajib diisi."
            });

        }

        const donationCode =
            generateDonationCode();

        const sql = `
            INSERT INTO donations
            (
                user_id,
                amount,
                payment_method,
                donation_code,
                status
            )
            VALUES
            (
                ?, ?, ?, ?, ?
            )
        `;

        db.query(

            sql,

            [
                userId,
                amount,
                payment_method,
                donationCode,
                "pending"
            ],

            (err, result) => {

                if (err) {
                    console.log(err);
                    return res.status(500).json({
                        success: false,
                        message:
                            "Gagal membuat donasi."
                    });
                }

                res.status(201).json({
                    success: true,
                    message:
                        "Donasi berhasil dibuat.",
                    donationId:
                        result.insertId,
                    donationCode
                });
            }
        );

    } catch (err) {

        console.log(err);

        res.status(500).json({
            success: false,

            message:
                "Internal server error."
        });
    }
};

/* ==========================================================
   GET DONATION BY ID
   GET /api/donations/:id
========================================================== */

exports.getDonationById = (req, res) => {

    // ===============================
    // CEK HASIL VERIFY TOKEN
    // ===============================
    console.log("===== GET DONATION =====");
    console.log("req.user : ", req.user);

    const { id } = req.params;

    const sql = `
        SELECT

            d.id,
            d.amount,
            d.payment_method,
            d.donation_code,
            d.status,
            d.created_at,

            u.name,
            u.email

        FROM donations d

        INNER JOIN users u
            ON d.user_id = u.id

        WHERE d.id = ?
    `;

    db.query(

        sql,

        [id],

        (err, result) => {

            if (err) {

                console.log(err);

                return res.status(500).json({
                    success: false,
                    message: "Gagal mengambil data donasi."
                });

            }

            if (result.length === 0) {

                return res.status(404).json({
                    success: false,
                    message: "Donasi tidak ditemukan."
                });

            }

            res.json({
                success: true,
                donation: result[0]
            });

        }

    );

};

/* ==========================================================
   PAY DONATION
   PUT /api/donations/:id/pay
========================================================== */

exports.payDonation = (req, res) => {

    const { id } = req.params;
    const sql = `
        UPDATE donations
        SET status = 'success'
        WHERE id = ?
    `;

    db.query(
        sql,
        [id],
        (err, result) => {

            if (err) {
                console.log(err);

                return res.status(500).json({
                    success: false,
                    message:
                        "Gagal memproses pembayaran."
                });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    success: false,
                    message:
                        "Donasi tidak ditemukan."
                });
            }

            res.json({

                success: true,
                message:
                    "Pembayaran berhasil.",
                status: "success"
            });
        }
    );
};