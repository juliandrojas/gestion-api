const pool = require("../config/db");

const Item = {
  findAll: async () => {
    const res = await pool.query("SELECT * FROM items");
    return res.rows;
  },

  findById: async (id) => {
    const res = await pool.query("SELECT * FROM items WHERE id = $1", [id]);
    return res.rows[0];
  },

  create: async (title, description, createdBy) => {
    const res = await pool.query(
      "INSERT INTO items (title, description, created_by) VALUES ($1, $2, $3) RETURNING *",
      [title, description, createdBy]
    );
    return res.rows[0];
  },

  deleteById: async (id) => {
    const res = await pool.query(
      "DELETE FROM items WHERE id = $1 RETURNING *",
      [id]
    );
    return res.rows[0];
  },
};

module.exports = Item;
