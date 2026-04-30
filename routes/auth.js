/*const express = require('express');
const router = express.Router();
const passport = require('passport');
const User = require('../models/User');

router.get('/register', (req, res) => res.render('register'));
router.post('/register', (req, res) => {
    User.register(new User({ username: req.body.username, isBuyer: req.body.isBuyer, age: req.body.age, phoneNumber: req.body.phoneNumber, favColor: req.body.favColor }), req.body.password, (err, user) => {
        if(err) return res.render('register');
        passport.authenticate('local')(req, res, () => res.redirect('/furniture'));
    });
});

router.get('/login', (req, res) => res.render('login'));
router.post('/login', passport.authenticate('local', { successRedirect: '/furniture', failureRedirect: '/login' }));

module.exports = router;*/
const express = require('express');
const router = express.Router();
const passport = require('passport');
const User = require('../models/User');

router.get('/register', (req, res) => res.render('register'));

router.post('/register', async (req, res) => {
    try {
        const { username, password, isBuyer, age, phoneNumber, favColor } = req.body;
        const newUser = new User({ 
            username, 
            isBuyer: isBuyer === 'true', 
            age, 
            phoneNumber, 
            favColor 
        });
        
        // Register the user
        const registeredUser = await User.register(newUser, password);
        
        // Log the user in after registration
        req.login(registeredUser, (err) => {
            if (err) return next(err);
            res.redirect('/furniture');
        });
    } catch (e) {
        console.error(e);
        res.render('register'); // You can pass error message here if needed
    }
});

router.get('/login', (req, res) => res.render('login'));
router.post('/login', passport.authenticate('local', { 
    successRedirect: '/furniture', 
    failureRedirect: '/login' 
}));

module.exports = router;