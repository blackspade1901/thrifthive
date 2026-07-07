const express = require("express");
const router = express.Router();
const Item = require("../models/Item");

// Browse page — supports ?category=&search=&sort=
router.get("/", async (req, res) => {
  try {
    const { category, search, sort } = req.query;
    const items = await Item.findAll({ category, search, sort });

    res.render("index", {
      items,
      category: category || "",
      search: search || "",
      sort: sort || "newest"
    });
  } catch (err) {
    console.error(err);
    res.status(500).send("Something went wrong loading the store.");
  }
});

// Item detail page
router.get("/items/:id", async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).send("Item not found.");
    res.render("item", { item });
  } catch (err) {
    console.error(err);
    res.status(500).send("Something went wrong loading this item.");
  }
});

// Cart / checkout page (cart contents are read from localStorage client-side)
router.get("/cart", (req, res) => {
  res.render("cart");
});

// Sell an item — simple form (GET shows form, POST creates the item)
router.get("/sell", (req, res) => {
  res.render("sell");
});

router.post("/sell", async (req, res) => {
  try {
    const { title, description, price, category, condition, imageUrl, listedBy } = req.body;
    const item = await Item.create({
      title,
      description,
      price: Number(price),
      category,
      condition,
      imageUrl,
      listedBy
    });
    res.redirect(`/items/${item.id}`);
  } catch (err) {
    console.error(err);
    res.status(400).send("Could not list item — check that all fields are filled in correctly.");
  }
});

module.exports = router;
