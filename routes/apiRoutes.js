const express = require("express");
const router = express.Router();
const Item = require("../models/Item");
const Order = require("../models/Order");

// Used by the cart page to fetch details for each item id stored in localStorage
router.get("/items/:id", async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ error: "Item not found." });
    res.json(item);
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: "Invalid item id." });
  }
});

// Checkout: creates an order + order_items and marks each item sold (in one transaction)
router.post("/checkout", async (req, res) => {
  try {
    const { buyerName, buyerEmail, shippingAddress, paymentMethod, itemIds } = req.body;

    if (!Array.isArray(itemIds) || itemIds.length === 0) {
      return res.status(400).json({ error: "Your cart is empty." });
    }

    const items = await Item.findByIds(itemIds);

    if (items.length !== itemIds.length) {
      return res.status(404).json({ error: "One or more items could not be found." });
    }

    const alreadySold = items.find((item) => item.is_sold);
    if (alreadySold) {
      return res.status(409).json({ error: `"${alreadySold.title}" has already been sold.` });
    }

    const order = await Order.createWithItems({
      buyerName,
      buyerEmail,
      shippingAddress,
      paymentMethod,
      items
    });

    res.status(201).json(order);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong placing your order." });
  }
});

module.exports = router;
