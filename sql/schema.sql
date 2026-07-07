-- Run this whole script in MySQL Workbench (or `mysql < schema.sql`)
-- to create the database and tables ThriftHive needs.

CREATE DATABASE IF NOT EXISTS thrifthive;
USE thrifthive;

CREATE TABLE IF NOT EXISTS items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(120) NOT NULL,
  description TEXT NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  category ENUM('clothing', 'books', 'furniture', 'electronics', 'decor') NOT NULL,
  item_condition ENUM('Like New', 'Good', 'Fair') NOT NULL,
  image_url VARCHAR(500) NOT NULL,
  is_sold BOOLEAN NOT NULL DEFAULT FALSE,
  listed_by VARCHAR(80) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  buyer_name VARCHAR(80) NOT NULL,
  buyer_email VARCHAR(120) NOT NULL,
  shipping_address VARCHAR(300) NOT NULL,
  payment_method VARCHAR(30) NOT NULL,
  total_amount DECIMAL(10, 2) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- One row per item purchased in an order — a real e-commerce order can
-- contain several items, so this can't just be a column on `orders`.
CREATE TABLE IF NOT EXISTS order_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT NOT NULL,
  item_id INT NOT NULL,
  title VARCHAR(120) NOT NULL,
  price_at_purchase DECIMAL(10, 2) NOT NULL,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (item_id) REFERENCES items(id)
);

CREATE INDEX idx_items_category ON items(category);
CREATE INDEX idx_items_is_sold ON items(is_sold);
