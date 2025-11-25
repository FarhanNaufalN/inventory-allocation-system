const { purchaseRequestService } = require('../container');

module.exports = {
  async list(req, res) {
    try {
      const purchaseRequests = await purchaseRequestService.list();
      res.json({ success: true, data: purchaseRequests });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  },

  async detail(req, res) {
    try {
      const purchaseRequest = await purchaseRequestService.getById(req.params.id);
      res.json({ success: true, data: purchaseRequest });
    } catch (error) {
      const status = error.message === 'Purchase request not found' ? 404 : 500;
      res.status(status).json({ success: false, message: error.message });
    }
  },

  async create(req, res) {
    try {
      const purchaseRequest = await purchaseRequestService.create(req.body);
      res.status(201).json({ success: true, data: purchaseRequest });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  },

  async update(req, res) {
    try {
      const purchaseRequest = await purchaseRequestService.update(req.params.id, req.body);
      res.json({ success: true, data: purchaseRequest });
    } catch (error) {
      const status =
        error.message === 'Purchase request not found' ? 404 : error.message.includes('DRAFT') ? 400 : 500;
      res.status(status).json({ success: false, message: error.message });
    }
  },

  async remove(req, res) {
    try {
      await purchaseRequestService.delete(req.params.id);
      res.json({ success: true });
    } catch (error) {
      const status =
        error.message === 'Purchase request not found' ? 404 : error.message.includes('DRAFT') ? 400 : 500;
      res.status(status).json({ success: false, message: error.message });
    }
  },
};

