const express = require('express');
const router = express.Router();

// GET request
router.get('/', (req, res) => {
  res.send('GET request received');
});

// POST request
router.post('/', (req, res) => {
  res.send('POST request received');
});

// PUT request
router.put('/:id', (req, res) => {
  res.send(`PUT request received for ID: ${req.params.id}`);
});

// DELETE request
router.delete('/:id', (req, res) => {
  res.send(`DELETE request received for ID: ${req.params.id}`);
});

module.exports = router;
