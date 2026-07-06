const db = require("../config/db");

exports.getStats = async (req, res) => {
  try {
    const [users] = await db.promise().query("SELECT COUNT(*) as total FROM users");
    const [donations] = await db.promise().query("SELECT SUM(amount) as total FROM donations");
    const [articles] = await db.promise().query("SELECT COUNT(*) as total FROM articles");

    res.json({
      users: users[0].total,
      donations: donations[0].total || 0,
      articles: articles[0].total
    });

  } catch (err) {
    res.status(500).json(err);
  }
};