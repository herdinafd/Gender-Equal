const db = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// ================= RECENT ACTIVITY =================
const addActivity = require("../helpers/activity");

// ================= REGISTER =================
exports.register = (req, res) => {

  const { name, email, password, role } = req.body;

  const checkSql = "SELECT * FROM users WHERE email = ?";

  db.query(checkSql, [email], (err, result) => {

    if (err) return res.status(500).json(err);

    if (result.length > 0) {
      return res.status(400).json({
        message: "Email sudah terdaftar!",
      });
    }

    const hashedPassword = bcrypt.hashSync(password, 10);

    const insertSql = `
      INSERT INTO users (name, email, password, role)
      VALUES (?, ?, ?, ?)
    `;

    db.query(
      insertSql,
      [name, email, hashedPassword, role],

      // callback dibuat async
      async (err, result) => {

        if (err) return res.status(500).json(err);

        const token = jwt.sign(
          {
            id: result.insertId,
            role,
          },
          process.env.JWT_SECRET,
          {
            expiresIn: "1d",
          }
        );

        // ==========================
        // SIMPAN RECENT ACTIVITY
        // ==========================
        try {

          await addActivity(
            "register",
            "User Baru",
            `${name} membuat akun baru`,
            "FaUsers",
            "green"
          );

        } catch (activityError) {

          console.log("Activity Error :", activityError);

        }

        res.json({
          success: true,
          message: "Register berhasil",
          token,
          user: {
            id: result.insertId,
            name,
            email,
            role,
            created_at: new Date(),
            avatar: null,
            bio: null,
          },
        });

      }
    );

  });

};

// ================= LOGIN =================
exports.login = (req, res) => {

  const { email, password } = req.body;

  const sql = "SELECT * FROM users WHERE email = ?";

  db.query(sql, [email], async (err, result) => {

    if (err) return res.status(500).json(err);

    if (result.length === 0) {
      return res.status(404).json({
        message: "User tidak ditemukan",
      });
    }

    const user = result[0];

    const isMatch = bcrypt.compareSync(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        message: "Password salah",
      });
    }

    const token = jwt.sign(
      {
        id: user.id,
        role: user.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d",
      }
    );

    // ==========================
    // SIMPAN RECENT ACTIVITY
    // ==========================
    try {

      await addActivity(
        "login",
        "User Login",
        `${user.name} berhasil login`,
        "FaSignInAlt",
        "blue"
      );

    } catch (activityError) {

      console.log("Activity Error :", activityError);

    }

    res.json({
      success: true,
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        created_at: user.created_at,
        avatar: user.avatar,
        bio: user.bio,
      },
    });

  });

};