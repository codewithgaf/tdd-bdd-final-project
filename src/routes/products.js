const express = require('express');
const { Product, Category, sequelize } = require('../models/product');
const { Op } = require('sequelize');
const { validateProduct, checkContentType } = require('../middleware/validation');

const router = express.Router();

/**
 * Health check endpoint
 */
router.get('/health', (req, res) => {
  res.status(200).json({ status: 200, message: 'OK' });
});

/**
 * CREATE A NEW PRODUCT
 */
router.post('/', checkContentType('application/json'), validateProduct, async (req, res) => {
  try {

    
    const product = await Product.create(req.body);

    
    const location = `/api/products/${product.id}`;
    res.status(201)
       .location(location)
       .json(product.serialize());
       
  } catch (error) {

    res.status(400).json({ 
      error: 'Bad Request', 
      message: error.message 
    });
  }
});

// READ A PRODUCT 
router.get('/:id', async (req, res) => {
  try {
	console.log('Request to Retrieve a product with id [%s]', req.params.id);
    
    const product = await Product.findByPk(req.params.id);

    if (product) {
      res.status(200).json(product.serialize());
    } else {
      res.status(404).json({ error: 'Not Found' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// UPDATE A PRODUCT
router.put('/:id', async (req, res) => {
    try {
      console.log('Request to Update a product with id [%s]', req.params.id);
      const product = await Product.findByPk(req.params.id);
      if (!product) {
        return res.status(404).json({ error: 'Not Found' });
      }
  
      // Use Product.deserialize(req.body) if static, or update fields directly:
      const data = Product.deserialize ? Product.deserialize(req.body) : req.body;
      await product.update(data);
  
      res.status(200).json(product.serialize());
    } catch (error) {
      if (error.name === 'SequelizeValidationError' || error.name === 'DataValidationError') {
        return res.status(400).json({ error: error.message });
      }
      console.error(error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
});

/**
 * DELETE A PRODUCT
 */
router.delete('/:id', async (req, res) => {
    try {
      const product = await Product.findByPk(req.params.id);
      if (product) {
        await product.destroy();
        res.status(204).send();
      } else {
        res.status(404).json({ error: 'Not Found' });
      }
    } catch (error) {
      res.status(500).json({ error: 'Internal Server Error' });
    }
});

/**
 * LIST AND FILTER PRODUCTS
 *
 * Supported query parameters:
 * ?name=Special Laptop
 * ?category=TOOLS
 * ?availability=true
 * ?available=true
 */
router.get('/', async (req, res) => {
    try {
      console.log('Request to list Products...');
  
      const { name, category } = req.query;
  
      const availability =
        req.query.availability !== undefined
          ? req.query.availability
          : req.query.available;
  
      const where = {};
  
      // Filter by product name
      if (name) {
        where.name = {
          [Op.like]: `%${name}%`
        };
      }
  
      // Filter by category
      if (category) {
        where.category = category;
      }
  
      // Filter by availability
      if (availability !== undefined) {
        if (!['true', 'false'].includes(availability)) {
          return res.status(400).json({
            error: 'Invalid availability value'
          });
        }
  
        where.available = availability === 'true';
      }
  
      const products = await Product.findAll({
        where
      });
  
      return res.status(200).json(
        products.map(product => product.serialize())
      );
  
    } catch (error) {
      console.error('List products error:', error);
  
      return res.status(500).json({
        error: 'Internal Server Error'
      });
    }
});

module.exports = router;