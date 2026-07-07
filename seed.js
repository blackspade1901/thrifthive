require("dotenv").config();
const pool = require("./config/db");

const items = [
  ["Vintage Denim Jacket", "Classic 90s-cut denim jacket, lightly faded.", 28, "clothing", "Good", "https://imgs.search.brave.com/iX3uWpa5bU4KaNb7mhS9Aan0qU3mN0IkucpvOqJXrbc/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLmV0/c3lzdGF0aWMuY29t/LzMxODc3OTE4L3Iv/aWwvZDRmYTY1Lzc1/NDY2NDI2NzcvaWxf/MzAweDMwMC43NTQ2/NjQyNjc3X2swMnIu/anBn", "Priya"],
  ["Wool Blend Overcoat", "Charcoal grey overcoat, tailored fit.", 45, "clothing", "Like New", "https://imgs.search.brave.com/mVMBPHWREJCT_kFk2Lq5nrdtolWZ4IT7AYt8d2B1Maw/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLmV0/c3lzdGF0aWMuY29t/LzE4NTQ2MjUxL3Iv/aWwvY2M0MWZhLzY1/MDQ1NDYwODEvaWxf/Nzk0eE4uNjUwNDU0/NjA4MV9obWd3Lmpw/Zw", "Marcus"],
  ["Floral Summer Dress", "Lightweight cotton dress, midi length, worn twice.", 18, "clothing", "Like New", "https://imgs.search.brave.com/CJ32IzZY-t8uZnyu0p8GtfeKVAaXZamzfzX7pfW1rqQ/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLmV0/c3lzdGF0aWMuY29t/LzU4ODI5MDg3L3Iv/aWwvZjVlNjQ3Lzc4/OTczNzQ4NjEvaWxf/MzAweDMwMC43ODk3/Mzc0ODYxXzN4cmUu/anBn", "Aiko"],
  ["The Great Gatsby (Hardcover)", "Hardcover edition with dust jacket, minor shelf wear.", 9, "books", "Good", "https://imgs.search.brave.com/BIbmLp-Qk5qhfdPpD2odjAQwqulpSsj54RoJYgON8rE/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/NDF1YjZENlVyMEwu/anBn", "Leah"],
  ["Sapiens by Yuval Noah Harari", "Paperback, some highlighting in first two chapters.", 7, "books", "Fair", "https://imgs.search.brave.com/RHBQo-QkYcVU9pAy126uJnJOz9uZAV3aCLrERs9wEMQ/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9qYW1l/c2NsZWFyLmNvbS93/cC1jb250ZW50L3Vw/bG9hZHMvMjAxNi8w/Ni9zYXBpZW5zLWJ5/LXl1dmFsLW5vYWgt/aGFyYXJpLmpwZw", "Devon"],
  ["Complete Sherlock Holmes Box Set", "4-volume set, covers intact.", 22, "books", "Like New", "https://imgs.search.brave.com/CfNUhHUfohO-DJlVardZx-_68YHL0iq1Zj90Vlmiz34/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/Ym9va3MyZG9vci5j/b20vY2RuL3Nob3Av/ZmlsZXMvdGh1bWJu/YWlsX2U4ZjUwNzg2/LTg5MzAtNDMxMi1i/YTQxLWE2MWQ5MDMy/MWYzMV81MTJ4NTEy/LmpwZz92PTE2OTE2/Njc4MjE", "Priya"],
  ["Mid-Century Oak Side Table", "Solid oak, tapered legs, small water ring on top.", 60, "furniture", "Good", "https://imgs.search.brave.com/K5qXpum42Tj5jNVGqCkDbyqWDmAEsDG8fHVQCE9-kpg/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLmV0/c3lzdGF0aWMuY29t/LzIxMzUxNzYxL3Iv/aWwvOTcxMzYxLzY4/NTY2NDI4MzgvaWxf/MzAweDMwMC42ODU2/NjQyODM4X254eWku/anBn", "Marcus"],
  ["Rattan Accent Chair", "Handwoven rattan chair with cushion, sturdy frame.", 85, "furniture", "Good", "https://imgs.search.brave.com/RMsvW1_pmsULwWQpfIHRTV3ci3vv4nbJWWpPIY73uV8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/dGhlbWF5ZmFpcmhh/bGwuY29tL2Nkbi9z/aG9wL2ZpbGVzL0FD/SDY1MzFCLVJPT00u/anBnP3Y9MTc2NTQw/NzE3MCZ3aWR0aD02/MDA", "Sofia"],
  ["Bookshelf, 5-Tier Walnut Finish", "Adjustable shelves, minor scuff on bottom panel.", 40, "furniture", "Fair", "https://imgs.search.brave.com/kALbbk96N8YnXwSeNzee96d-J3S0YrlyIqRMZMY6K3s/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/NDFrVWpGa09HRkwu/anBn", "Devon"],
  ["Instant Camera (Polaroid-style)", "Works perfectly, includes original strap.", 35, "electronics", "Good", "https://imgs.search.brave.com/Cw1pGA9wQ7eKdJuFLiONFfI3p9t4T-SU7MU0g8Va27E/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9maWxt/Y2FtZXJhc3RvcmUu/Y28udWsvY2RuL3No/b3AvZmlsZXMvdmlu/dGFnZS1wb2xhcm9p/ZC1pbnN0YW50LWZp/bG0tbGFuZC1jYW1l/cmEtMTAwMC0zLnBu/Zz92PTE2ODkyNDcz/ODcmd2lkdGg9NDYw", "Aiko"],
  ["Bluetooth Turntable", "Belt-drive turntable with Bluetooth output, tested.", 70, "electronics", "Good", "https://imgs.search.brave.com/xbdWQ9iGunDzO4pkqEaXiYmyaejf-4L5HW6MEE9FAn0/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/aG12LmNvbS9yL3ct/MzIwL2htdi9maWxl/cy9iNi9iNmJhMTcz/Zi02NGE5LTQxMDUt/OWJhZC1lOWZkYzc4/YmIzZTAucG5n", "Leah"],
  ["Noise-Cancelling Headphones", "Over-ear headphones, battery holds a full charge.", 48, "electronics", "Like New", "https://imgs.search.brave.com/MKhsKdU-_GN9JWPeJrZmE35dm9O1kbR5QQbU0WBpU1c/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90ZWNo/Z2VhcmxhYi5iLWNk/bi5uZXQvcGhvdG9z/LzQwLzQzLzUyNTc3/OF82NjQzX0wyLmpw/Zw", "Sofia"],
  ["Handwoven Wall Tapestry", "Earth-tone macrame tapestry, approx 3ft x 4ft.", 15, "decor", "Like New", "https://imgs.search.brave.com/BRyWV2gEAOXBKqCI_hENuPpMHzR6vapBmz06vNLpKLQ/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9sYWxl/c3R1ZGlvLmNvbS9j/ZG4vc2hvcC9maWxl/cy9HZWxvLW5hdHVy/YWwtY29sb3JmdWwt/dGFwZXN0cnktd292/ZW4td2FsbC1oYW5n/aW5ncy1tb2Rlcm4t/ZGVjb3JhdGlvbnMt/TGFsZS1TdHVkaW8t/Xy1TaG9wLVdvdmVu/LVdhbGwtSGFuZ2lu/Z3MtTGFsZXN0dWRp/by1MYWxlc2hvcC5q/cGc_dj0xNzMzODMz/NjQzJndpZHRoPTcy/MA", "Priya"],
  ["Brass Table Lamp", "Antique brass finish, new bulb included.", 26, "decor", "Fair", "https://imgs.search.brave.com/PaXKBaIWIVklOT6JcTG6LWfdfgzZUZxMzsWJhYV7oNw/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/NzFIcVNLWW9BUEwu/anBn", "Marcus"],
  ["Ceramic Vase Set (3-piece)", "Hand-glazed ceramic vases, graduated sizes.", 20, "decor", "Good", "https://imgs.search.brave.com/ryxNa1ZleYM8_ssSNjXonvoUOVEne44HTV3zPimezfg/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/NzFncFFBNUVQaEwu/anBn", "Aiko"]
];

async function seed() {
  try {
    await pool.query("DELETE FROM order_items");
    await pool.query("DELETE FROM orders");
    await pool.query("DELETE FROM items");
    console.log("Cleared existing data");

    for (const item of items) {
      await pool.query(
        `INSERT INTO items (title, description, price, category, item_condition, image_url, listed_by)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        item
      );
    }

    console.log(`Inserted ${items.length} items`);
    await pool.end();
    console.log("Done.");
  } catch (err) {
    console.error("Seeding failed:", err.message);
    process.exit(1);
  }
}

seed();
