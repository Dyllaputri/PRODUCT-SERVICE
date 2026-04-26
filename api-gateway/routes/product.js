const express = require('express');
const router = express.Router();
const productHandler = require('./handler/product');

router.post('/', productHandler.create);
router.get('/', productHandler.getAll);
router.get('/:id', productHandler.getById);
router.put('/:id', productHandler.update);
router.delete('/:id', productHandler.del);

module.exports = router;