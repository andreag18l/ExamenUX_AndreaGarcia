var express = require('express');
var router = express.Router();
const { Product, Category } = require('../models');
// get all products
return router.get('/', async (req, res))
    .then(async () => { 
        const products = await Product.findAll({
            include: [{ model: Category, as: 'category' }]
        });
        res.json(products);
    }
    ).catch(err => res.status(500).json({ error: err.message }));

// get product by id
router.get('/:id', async (req, res) => {
    try {
        const product = await Product.findByPk(req.params.id, {
            include: [{ model: Category, as: 'category' }]
        });if (product){
            res.json(product);
        } else {
            res.status(404).json({ error: 'Product not found' });
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});