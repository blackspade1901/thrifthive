const pool = require("../config/db");

const Item = {
  // filters: { category, search, sort }
  async findAll({ category, search, sort } = {}) {
    let sql = "SELECT *, item_condition AS `condition`, image_url AS imageUrl FROM items WHERE 1=1";
    const params = [];

    if (category) {
      sql += " AND category = ?";
      params.push(category);
    }
    if (search) {
      sql += " AND title LIKE ?";
      params.push(`%${search}%`);
    }

    if (sort === "price_asc") sql += " ORDER BY price ASC";
    else if (sort === "price_desc") sql += " ORDER BY price DESC";
    else sql += " ORDER BY created_at DESC"; // newest first (default)

    const [rows] = await pool.query(sql, params);
    return rows;
  },

  async findById(id) {
    const [rows] = await pool.query(
      "SELECT *, item_condition AS `condition`, image_url AS imageUrl FROM items WHERE id = ?",
      [id]
    );
    return rows[0] || null;
  },

  async findByIds(ids) {
    if (ids.length === 0) return [];
    const placeholders = ids.map(() => "?").join(", ");
    const [rows] = await pool.query(
      `SELECT *, item_condition AS \`condition\`, image_url AS imageUrl FROM items WHERE id IN (${placeholders})`,
      ids
    );
    return rows;
  },

  async create({ title, description, price, category, condition, imageUrl, listedBy }) {
    const [result] = await pool.query(
      `INSERT INTO items (title, description, price, category, item_condition, image_url, listed_by)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [title, description, price, category, condition, imageUrl, listedBy]
    );
    return this.findById(result.insertId);
  },

  async markSold(ids) {
    if (ids.length === 0) return;
    const placeholders = ids.map(() => "?").join(", ");
    await pool.query(`UPDATE items SET is_sold = TRUE WHERE id IN (${placeholders})`, ids);
  }
};

module.exports = Item;
