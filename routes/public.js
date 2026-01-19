const express = require('express');
const fs = require('fs');
const path = require('path');

const router = express.Router();

// Public route: product detail (HTML)
router.get('/product/:id', (req, res) => {
  const products = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/products.json')));
  const product = products.find(p => p.id == req.params.id);

  if (!product) {
    return res.status(404).send('<h1>Product not found</h1>');
  }

  res.render('product', { product });
});

module.exports = router;
