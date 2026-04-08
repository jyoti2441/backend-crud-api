const express = require('express');
const router = express.Router();
router.post('/api/user/:id', (req, res) => {
    res.send({
        id,
        name,
        email,
        contact
    });
});