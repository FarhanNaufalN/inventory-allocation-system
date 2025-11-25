const router = require('express').Router();
const controller = require('../controllers/stock.controller');

router.get('/', controller.list);

module.exports = router;

