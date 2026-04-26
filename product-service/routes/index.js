const express = require('express');
const router = express.Router();

/* GET home page. */  // ✅ BENAR

router.get('/', (req, res) => {
  res.send('index jalan');
});

module.exports = router;