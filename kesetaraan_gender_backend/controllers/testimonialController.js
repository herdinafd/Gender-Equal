const db = require("../config/db");

exports.createTestimonial = (req, res) => {

    const { title, content } = req.body;
    const user_id = req.user.id;

    const sql = "INSERT INTO testimonials (user_id,title,content) VALUES (?,?,?)";

    db.query(sql, [user_id, title, content], (err, result) => {

        if (err) return res.status(500).json(err);

        res.json({ message: "Testimonial submitted" });

    });

};

exports.getTestimonials = (req, res) => {

    const sql = "SELECT * FROM testimonials WHERE status='approved'";

    db.query(sql, (err, result) => {

        if (err) return res.status(500).json(err);

        res.json(result);

    });

};