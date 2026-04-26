const express = require('express');
const router = express.Router();
const { Product } = require('../models');

// GET ALL PRODUCTS
router.get('/', async (req, res) => {
  const products = await Product.findAll();

  return res.json({
    status: 'success',
    data: products
  });
});

// GET PRODUCT BY ID
router.get('/:id', async (req, res) => {
  const product = await Product.findByPk(req.params.id);

  if (!product) {
    return res.status(404).json({
      status: 'error',
      message: 'Product tidak ditemukan'
    });
  }

  return res.json({
    status: 'success',
    data: product
  });
});

// CREATE PRODUCT
router.post('/', async (req, res) => {
  try {
    const { nama, harga, stok, deskripsi } = req.body;

    if (!nama || !harga || !stok) {
      return res.status(400).json({
        status: 'error',
        message: 'Nama, harga, dan stok wajib diisi'
      });
    }

    const product = await Product.create({
      nama,
      harga,
      stok,
      deskripsi
    });

    return res.status(201).json({
      status: 'success',
      data: product
    });

  } catch (error) {
    return res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
});

// UPDATE PRODUCT
router.put('/:id', async (req, res) => {
  const product = await Product.findByPk(req.params.id);

  if (!product) {
    return res.status(404).json({
      status: 'error',
      message: 'Product tidak ditemukan'
    });
  }

  await product.update(req.body);

  return res.json({
    status: 'success',
    data: product
  });
});

// DELETE PRODUCT
router.delete('/:id', async (req, res) => {
  const product = await Product.findByPk(req.params.id);

  if (!product) {
    return res.status(404).json({
      status: 'error',
      message: 'Product tidak ditemukan'
    });
  }

  await product.destroy();

  return res.json({
    status: 'success',
    message: 'Product berhasil dihapus'
  });
});

module.exports = router;