"use strict";

const axios = require("axios");
const logger = require("../utils/logger");

class HubFoomService {
  constructor({
    baseURL = process.env.HUB_FOOM_BASE_URL || "https://hub.foomid.id/api/request",
    purchaseRequestPath = process.env.HUB_FOOM_PURCHASE_REQUEST_PATH || "/purchase",
    timeout = Number(process.env.HUB_FOOM_TIMEOUT || 10000),
    apiKey = process.env.HUB_FOOM_API_KEY,
    secretKey = process.env.HUB_FOOM_SECRET_KEY,
    axiosInstance,
  } = {}) {
    this.purchaseRequestPath = purchaseRequestPath;
    this.client =
      axiosInstance ||
      axios.create({
        baseURL,
        timeout,
        headers: {
          "Content-Type": "application/json",
          ...(secretKey ? { "secret-key": secretKey } : {}),
        },
      });

    if (apiKey) {
      this.client.defaults.headers.common.Authorization = `Bearer ${apiKey}`;
    }
  }

  async notifyPurchaseRequest(purchaseRequest) {
    const data =
      typeof purchaseRequest?.get === "function"
        ? purchaseRequest.get({ plain: true })
        : purchaseRequest;

    const details = (data.PurchaseRequestItems || []).map((item) => ({
      product_name: item.Product?.name,
      sku_barcode: item.Product?.sku,
      qty: item.quantity,
    }));

    const payload = {
      vendor: data.vendor,
      reference: data.reference,
      qty_total: details.reduce((acc, item) => acc + (item.qty || 0), 0),
      details,
    };

    try {
      await this.client.post(this.purchaseRequestPath, payload);
      logger.info("hub.foomid notify success", { reference: payload.reference });
      return payload;
    } catch (error) {
      logger.error("hub.foomid notify failed", {
        reference: payload.reference,
        message: error.message,
        status: error.response?.status,
      });

      const wrappedError = new Error("Failed to notify hub.foomid");
      wrappedError.statusCode = error.response?.status || 502;
      wrappedError.cause = error;
      throw wrappedError;
    }
  }
}

module.exports = HubFoomService;
module.exports.createHubFoomService = (config = {}) => new HubFoomService(config);

