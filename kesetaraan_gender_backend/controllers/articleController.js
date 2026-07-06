const db = require("../config/db");

// =============================
// HELPER RECENT ACTIVITY
// =============================
const addActivity = require("../helpers/activity");

// =====================================================
// GET ALL ARTICLES
// =====================================================
exports.getArticles = (req, res) => {

    const sql = `
        SELECT *
        FROM articles
        ORDER BY created_at DESC
    `;

    db.query(sql, (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json(result);

    });

};

// =====================================================
// GET ARTICLE BY ID
// =====================================================
exports.getArticleById = (req, res) => {

    const { id } = req.params;

    db.query(
        "SELECT * FROM articles WHERE id=?",
        [id],
        (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            if (result.length === 0) {
                return res.status(404).json({
                    message: "Artikel tidak ditemukan"
                });
            }

            res.json(result[0]);

        }
    );

};

// =====================================================
// CREATE ARTICLE
// =====================================================
exports.createArticle = (req, res) => {

    const admin = req.user.name;

    const {
        title,
        content,
        image,
        link,
        status
    } = req.body;

    const sql = `
        INSERT INTO articles
        (
            title,
            content,
            image,
            link,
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
            title,
            content,
            image,
            link,
            status
        ],

        async (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            // =============================
            // RECENT ACTIVITY
            // =============================
            try {

                await addActivity(

                    "article",

                    "Artikel Baru",

                    `${admin} menambahkan artikel "${title}"`,

                    "FaNewspaper",

                    "orange"

                );

            } catch (activityError) {

                console.log(activityError);

            }

            res.json({

                success: true,

                message: "Artikel berhasil ditambahkan",

                id: result.insertId

            });

        }

    );

};

// =====================================================
// UPDATE ARTICLE
// =====================================================
exports.updateArticle = (req, res) => {

    const { id } = req.params;

    const admin = req.user.name;

    const {
        title,
        content,
        image,
        link,
        status
    } = req.body;

    const sql = `
        UPDATE articles
        SET
            title=?,
            content=?,
            image=?,
            link=?,
            status=?
        WHERE id=?
    `;

    db.query(
        sql,
        [
            title,
            content,
            image,
            link,
            status,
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

                    "article",

                    "Artikel Diperbarui",

                    `${admin} mengubah artikel "${title}"`,

                    "FaEdit",

                    "blue"

                );

            } catch (activityError) {

                console.log(activityError);

            }

            res.json({

                success: true,

                message: "Artikel berhasil diperbarui"

            });

        }

    );

};

// =====================================================
// DELETE ARTICLE
// =====================================================
exports.deleteArticle = (req, res) => {

    const { id } = req.params;

    const admin = req.user.name;

    db.query(

        "SELECT title FROM articles WHERE id=?",

        [id],

        (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            if (result.length === 0) {
                return res.status(404).json({
                    message: "Artikel tidak ditemukan"
                });
            }

            const title = result[0].title;

            db.query(

                "DELETE FROM articles WHERE id=?",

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

                            "article",

                            "Artikel Dihapus",

                            `${admin} menghapus artikel "${title}"`,

                            "FaTrash",

                            "red"

                        );

                    } catch (activityError) {

                        console.log(activityError);

                    }

                    res.json({

                        success: true,

                        message: "Artikel berhasil dihapus"

                    });

                }

            );

        }

    );

};