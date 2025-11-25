const router = require('express').Router();
const controller = require('../controllers/warehouse.controller');

router.get('/', controller.list);

module.exports = router;

