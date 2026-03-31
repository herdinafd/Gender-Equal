const db = require("../config/db");

exports.createDonation = (req, res) => {

    const { amount, message } = req.body;
    const user_id = req.user.id;

    const sql = "INSERT INTO donations (user_id,amount,message) VALUES (?,?,?)";

    db.query(sql, [user_id, amount, message], (err, result) => {

        if (err) return res.status(500).json(err);

        res.json({ message: "Donation created" });

    });

};

exports.getDonations = (req, res) => {

    const sql = "SELECT * FROM donations";

    db.query(sql, (err, result) => {

        if (err) return res.status(500).json(err);

        res.json(result);

    });

};