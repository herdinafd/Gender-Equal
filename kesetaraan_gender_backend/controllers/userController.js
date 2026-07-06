 const db = require("../config/db");

exports.getUserActivity = (req, res) => {

    const userId = req.user.id;

    const sql = `
        SELECT
        (
            SELECT COUNT(*)
            FROM testimonials
            WHERE user_id = ?
        ) AS storyCount,

        (
            SELECT COALESCE(SUM(amount),0)
            FROM donations
            WHERE user_id = ?
        ) AS totalDonation,

        (
            SELECT COUNT(*)
            FROM program_registrations
            WHERE user_id = ?
        ) AS programCount
    `;

    db.query(
        sql,
        [userId, userId, userId],
        (err, result) => {

            if(err){
                return res.status(500).json(err);
            }

            res.json(result[0]);

        }
    );

};

/* =====================================
   GET ALL USERS
===================================== */

exports.getUsers = (req, res) => {

    const sql = `
        SELECT
            id,
            name,
            email,
            role,
            created_at
        FROM users
        ORDER BY id DESC
    `;

    db.query(sql, (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json({
            success: true,
            total: result.length,
            data: result
        });

    });

};

/* =====================================
   GET USER BY ID
===================================== */

exports.getUserById = (req, res) => {

    const { id } = req.params;

    db.query(
        `
        SELECT
            id,
            name,
            email,
            role,
            created_at
        FROM users
        WHERE id=?
        `,
        [id],
        (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json(result[0]);

        }
    );

};

/* =====================================
   UPDATE USER
===================================== */

exports.updateUser = (req, res) => {

    const { id } = req.params;

    const {
        name,
        email,
        role
    } = req.body;

    db.query(
        `
        UPDATE users
        SET
            name=?,
            email=?,
            role=?
        WHERE id=?
        `,
        [
            name,
            email,
            role,
            id
        ],
        (err) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                success: true,
                message: "User berhasil diperbarui"
            });

        }
    );

};

/* =====================================
   DELETE USER
===================================== */

exports.deleteUser = (req, res) => {

    const { id } = req.params;

    db.query(
        "DELETE FROM users WHERE id=?",
        [id],
        (err) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                success: true,
                message: "User berhasil dihapus"
            });

        }
    );

};
