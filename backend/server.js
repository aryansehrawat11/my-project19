const express = require('express');
const cors = require('cors');
const products = require('./data/products');

const app = express();
app.use(cors()); // allow cross-origin requests
app.use(express.json());

// GET route - return all products
app.get('/api/products', (req, res) => {
  res.json(products);
});

const PORT = 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
