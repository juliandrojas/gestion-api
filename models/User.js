const pool = require("../config/db");
const bcrypt = require("bcryptjs");

const User = {
  findByEmail: async (email) => {
    const res = await pool.query("SELECT * FROM users WHERE email = $1", [
      email,
    ]);
    return res.rows[0];
  },

  create: async (username, email, password, role) => {
    const hashed = await bcrypt.hash(password, 10);
    const res = await pool.query(
      "INSERT INTO users (username, email, password, role) VALUES ($1, $2, $3, $4) RETURNING *",
      [username, email, hashed, role]
    );
    return res.rows[0];
  },
};

module.exports = User;
