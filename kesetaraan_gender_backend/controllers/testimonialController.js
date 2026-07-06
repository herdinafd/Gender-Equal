const db = require("../config/db");

// =============================
// HELPER RECENT ACTIVITY
// =============================
const addActivity = require("../helpers/activity");

/* =========================
   CREATE TESTIMONIAL
========================= */

exports.createTestimonial = (req, res) => {

    const userId = req.user.id;

    const {
        name,
        message,
        gender
    } = req.body;

    console.log(req.body);
    console.log("Gender =", gender);

    const sql = `
        INSERT INTO testimonials
        (
            user_id,
            name,
            message,
            gender
        )
        VALUES
        (
            ?, ?, ?, ?
        )
    `;

    db.query(

        sql,

        [
            userId,
            name,
            message,
            gender
        ],

        async (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            // =============================
            // SIMPAN RECENT ACTIVITY
            // =============================
            try {

                await addActivity(

                    "testimonial",

                    "Testimoni Baru",

                    `${name} mengirim testimoni`,

                    "FaComments",

                    "pink"

                );

            } catch (activityError) {

                console.log("Activity Error :", activityError);

            }

            res.json({

                success: true,

                message: "Testimoni berhasil dikirim",

                id: result.insertId

            });

        }

    );

};

/* =========================
   GET ALL TESTIMONIALS
========================= */

exports.getTestimonial = (req, res) => {

    const sql = `
        SELECT *
        FROM testimonials
        ORDER BY id DESC
    `;

    db.query(sql, (err, result) => {

        if (err) {

            console.error(err);

            return res.status(500).json({

                success: false,

                message: "Gagal mengambil data testimonial",

                error: err

            });

        }

        res.json(result);

    });

};

/* =========================
   GET TESTIMONIAL BY ID
========================= */

exports.getTestimonialById = (req, res) => {

    const { id } = req.params;

    db.query(

        "SELECT * FROM testimonials WHERE id = ?",

        [id],

        (err, result) => {

            if (err) {


                return res.status(500).json(err);

            }

            if (result.length === 0) {

                return res.status(404).json({

                    message: "Testimoni tidak ditemukan"

                });

            }

            res.json(result[0]);

        }

    );

};

/* =========================
   UPDATE TESTIMONIAL
========================= */

exports.updateTestimonial = (req, res) => {

    const { id } = req.params;

    const {

        name,

        message,

        gender

    } = req.body;

    const sql = `
        UPDATE testimonials
        SET
            name = ?,
            message = ?,
            gender = ?
        WHERE id = ?
    `;

    db.query(

        sql,

        [

            name,

            message,

            gender,

            id

        ],

        async (err) => {

            if (err) {

                return res.status(500).json(err);

            }

            // =============================
            // RECENT ACTIVITY
            // =============================
            try {

                await addActivity(

                    "testimonial",

                    "Testimoni Diperbarui",

                    `${req.user.name} mengubah testimoni ${name}`,

                    "FaEdit",

                    "blue"

                );

            } catch (activityError) {

                console.log("Activity Error :", activityError);

            }

            res.json({

                success: true,

                message: "Testimoni berhasil diperbarui"

            });

        }

    );

};

/* =========================
   DELETE TESTIMONIAL
========================= */

exports.deleteTestimonial = (req, res) => {

    const { id } = req.params;

    db.query(

        "SELECT name FROM testimonials WHERE id = ?",

        [id],

        (err, result) => {

            if (err) {

                return res.status(500).json(err);

            }

            if (result.length === 0) {

                return res.status(404).json({

                    message: "Testimoni tidak ditemukan"

                });

            }

            const testimonialName = result[0].name;

            db.query(

                "DELETE FROM testimonials WHERE id = ?",

                [id],

                async (err) => {

                    if (err) {

                        return res.status(500).json(err);

                    }

                    // =============================
                    // RECENT ACTIVITY
                    // =============================
                    try {

                        await addActivity(

                            "testimonial",

                            "Testimoni Dihapus",

                            `${req.user.name} menghapus testimoni ${testimonialName}`,

                            "FaTrash",

                            "red"

                        );

                    } catch (activityError) {

                        console.log("Activity Error :", activityError);

                    }

                    res.json({

                        success: true,

                        message: "Testimoni berhasil dihapus"

                    });

                }

            );

        }

    );

};

/* =========================
   APPROVE TESTIMONIAL
========================= */

exports.approveTestimonial = (req, res) => {

    const { id } = req.params;

    db.query(

        "SELECT name FROM testimonials WHERE id = ?",

        [id],

        (err, result) => {

            if (err) {

                return res.status(500).json(err);

            }

            if (result.length === 0) {

                return res.status(404).json({

                    message: "Testimoni tidak ditemukan"

                });

            }

            const testimonialName = result[0].name;

            db.query(

                `
                UPDATE testimonials
                SET status = 'approved'
                WHERE id = ?
                `,

                [id],

                async (err) => {

                    if (err) {

                        return res.status(500).json(err);

                    }

                    // =============================
                    // RECENT ACTIVITY
                    // =============================
                    try {

                        await addActivity(

                            "testimonial",

                            "Testimoni Disetujui",

                            `${req.user.name} menyetujui testimoni ${testimonialName}`,

                            "FaCheckCircle",

                            "green"

                        );

                    } catch (activityError) {

                        console.log("Activity Error :", activityError);

                    }

                    res.json({

                        success: true,

                        message: "Testimoni berhasil disetujui"

                    });

                }

            );

        }

    );

};