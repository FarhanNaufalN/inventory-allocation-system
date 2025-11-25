const { purchaseRequestService } = require('../container');

module.exports = {
  async receiveStock(req, res) {
    try {
      const result = await purchaseRequestService.handleReceiveStockWebhook(req.body);
      res.json({ success: true, data: result });
    } catch (error) {
      const status = error.statusCode || (error.message.includes('not found') ? 404 : 400);
      res.status(status).json({ success: false, message: error.message });
    }
  },
};

