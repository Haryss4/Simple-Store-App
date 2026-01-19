const express = require('express');
const fs = require('fs');
const path = require('path');

const router = express.Router();

// API route: product detail (JSON)
router.get('/product/:id', (req, res) => {
  const products = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/products.json')));
  const product = products.find(p => p.id == req.params.id);

  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }

  res.json(product);
});

// Example: get all users
router.get('/users', (req, res) => {
  const users = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/users.json')));
  res.json(users);
});

// Example: get all orders
router.get('/orders', (req, res) => {
  const orders = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/orders.json')));
  res.json(orders);
});

module.exports = router;
