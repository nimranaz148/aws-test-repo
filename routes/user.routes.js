const express = require('express')  ;
const { createFunction } = require('../controllers/user.controllers');
const { createvalidationMiddleware } = require('../middlewares/user.middleware');



const router = express.Router();


router.post('/create',createvalidationMiddleware, createFunction)


module.exports = router;