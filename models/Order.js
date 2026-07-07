const pool = require("../config/db");

const Order = {
  /**
   * Creates an order and its line items, and marks the purchased items sold —
   * all inside a single MySQL transaction, so a failure partway through
   * (e.g. the server crashing between steps) can't leave the database with
   * an order that has no items, or items marked sold with no matching order.
   */
  async createWithItems({ buyerName, buyerEmail, shippingAddress, paymentMethod, items }) {
    const connection = await pool.getConnection();
    try {
      await connection.beginTransaction();

      const totalAmount = items.reduce((sum, item) => sum + Number(item.price), 0);

      const [orderResult] = await connection.query(
        `INSERT INTO orders (buyer_name, buyer_email, shipping_address, payment_method, total_amount)
         VALUES (?, ?, ?, ?, ?)`,
        [buyerName, buyerEmail, shippingAddress, paymentMethod, totalAmount]
      );
      const orderId = orderResult.insertId;

      for (const item of items) {
        await connection.query(
          `INSERT INTO order_items (order_id, item_id, title, price_at_purchase)
           VALUES (?, ?, ?, ?)`,
          [orderId, item.id, item.title, item.price]
        );
      }

      const itemIds = items.map((item) => item.id);
      const placeholders = itemIds.map(() => "?").join(", ");
      await connection.query(
        `UPDATE items SET is_sold = TRUE WHERE id IN (${placeholders})`,
        itemIds
      );

      await connection.commit();

      return {
        id: orderId,
        buyerName,
        buyerEmail,
        shippingAddress,
        paymentMethod,
        totalAmount,
        items: items.map((item) => ({ title: item.title, priceAtPurchase: item.price }))
      };
    } catch (err) {
      await connection.rollback();
      throw err;
    } finally {
      connection.release();
    }
  }
};

module.exports = Order;
