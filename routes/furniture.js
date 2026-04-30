const express = require('express');
const router = express.Router();
const Furniture = require('../models/Furniture');

router.get('/', async (req, res) => {
    const furniture = await Furniture.find({});
    res.render('index', { furniture });
});

router.get('/:id', async (req, res) => {
    const item = await Furniture.findById(req.params.id);
    res.render('show', { item });
});

router.post('/:id/delete', async (req, res) => {
    await Furniture.findByIdAndDelete(req.params.id);
    res.redirect('/furniture');
});

module.exports = router;