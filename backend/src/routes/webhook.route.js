const router = require('express').Router();
const controller = require('../controllers/webhook.controller');

router.post('/receive-stock', controller.receiveStock);

module.exports = router;

