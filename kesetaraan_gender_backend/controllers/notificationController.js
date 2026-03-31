const db = require("../config/db");

exports.getNotifications = async (req, res) => {

 try {

   const [rows] = await db.query(
     "SELECT * FROM notifications ORDER BY created_at DESC LIMIT 5"
   );

   res.json(rows);

 } catch (error) {
   res.status(500).json(error);
 }

};