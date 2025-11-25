"use strict";

const format = (level, message, meta) => {
  const timestamp = new Date().toISOString();
  const body = meta ? `${message} ${JSON.stringify(meta)}` : message;
  return `[${timestamp}] [${level}] ${body}`;
};

module.exports = {
  info(message, meta) {
    console.log(format("INFO", message, meta));
  },

  warn(message, meta) {
    console.warn(format("WARN", message, meta));
  },

  error(message, meta) {
    console.error(format("ERROR", message, meta));
  },
};

