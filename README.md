# ThriftHive (MySQL Version)

The same simple 3-page thrift store app, now using **MySQL** instead of
MongoDB — a single Node.js + Express app, server-rendered with EJS, no build
tools, no layered architecture. Good fit for a "build a small e-commerce site
with a backend + relational database" lab assignment.

## Pages

1. **Browse (`/`)** — list of items with search, category filter, and sort.
2. **Item detail (`/items/:id`)** — description, price, condition, Add to
   Cart / Buy Now (hidden once sold).
3. **Cart & checkout (`/cart`)** — cart items (read from `localStorage`),
   running total, checkout form, order confirmation.

Bonus page: **Sell an item (`/sell`)** — simple form to list a new item.

## Tech stack

- Node.js + Express
- **MySQL**, queried directly with `mysql2` (no ORM) — plain parameterized
  SQL in `models/Item.js` and `models/Order.js`
- EJS for server-rendered pages
- Plain HTML/CSS/vanilla JS — no React, no bundler
- Cart state stored in the browser's `localStorage` (no sessions, no accounts)

## Project structure

```
thrifthive-mysql/
  sql/schema.sql   run this in MySQL Workbench to create the database + tables
  config/db.js     the one place the app connects to MySQL (a connection pool)
  models/          Item.js, Order.js — plain SQL query functions
  routes/
    pageRoutes.js  renders the EJS pages
    apiRoutes.js   small JSON endpoints used by cart.js (item lookup, checkout)
  views/           EJS templates (index, item, cart, sell) + shared partials
  public/          style.css, cart.js (served as static files)
  seed.js          populates sample items
  server.js        app entrypoint
```

## Database schema
Three tables (see `sql/schema.sql` for the full definitions):

- **items** — one row per thrift listing (title, price, category, condition,
  image URL, `is_sold` flag, who listed it).
- **orders** — one row per checkout (buyer info, shipping address, payment
  method, total).
- **order_items** — one row per item *within* an order. An order can contain
  several items, so this can't just be a column on `orders` — it's a
  standard one-to-many relational pattern.

## Setup

### 1. Create the database in MySQL Workbench

1. Open MySQL Workbench and connect to your local MySQL server (install
   MySQL Community Server first if you haven't: https://dev.mysql.com/downloads/mysql/).
2. Open `sql/schema.sql` in Workbench (**File → Open SQL Script**).
3. Run the whole script (the lightning bolt icon, or `Ctrl+Shift+Enter`).
   This creates the `thrifthive` database and its three tables.
4. You can browse the empty tables afterward in the **Schemas** panel on the
   left to confirm they were created.

### 2. Configure the app

```bash
npm install
cp .env.example .env
```

Edit `.env` with the same credentials you use to connect in Workbench:

```
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=thrifthive
```

### 3. Seed and run

```bash
npm run seed     # adds 15 sample items to the database
npm run dev      # starts the app at http://localhost:3000 (auto-reload)
# or: npm start  # without auto-reload
```

Open `http://localhost:3000`. You can also refresh the **Schemas** panel in
Workbench at any point and run `SELECT * FROM items;` to see the data your
app is reading and writing.

## How the cart works

There's no login system, so the cart is just an array of item IDs stored in
the browser's `localStorage`. `public/js/cart.js` adds/removes items and
fetches each item's details from `/api/items/:id` when the cart page loads.
Checkout sends the item IDs to `/api/checkout`, which:

1. Looks up all the items and checks none are already sold.
2. Inserts a row into `orders`.
3. Inserts one row per item into `order_items`.
4. Marks each item `is_sold = TRUE`.

Steps 2–4 run inside a single MySQL transaction (`BEGIN` / `COMMIT` /
`ROLLBACK` — see `models/Order.js`), so a failure partway through can't leave
an order without its items, or items marked sold with no matching order.

## Notes on this version

- **No ORM.** Queries are plain SQL strings with `?` placeholders (via
  `mysql2`), which keeps everything visible without needing to learn
  Sequelize/Prisma syntax on top of SQL itself.
- **No layered architecture.** Routes call model functions directly — easy to
  follow top-to-bottom for a project this size.
- **No automated tests.** Kept out to keep the project focused and easy to
  run/grade as-is.
- **No authentication, real payments, or image upload** — buyer/lister names
  are plain text fields, payment method is a mock dropdown, and images are
  just URLs (seeded with picsum.photos placeholders).
