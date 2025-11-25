module.exports = {
  development: {
    username: "postgres",
    password: "foomtest1?",
    database: "foom_inventory",
    host: "127.0.0.1",
    dialect: "postgres",
  },
  test: {
    username: "postgres",
    password: "foomtest1?",
    database: "foom_inventory_test",
    host: "127.0.0.1",
    dialect: "postgres",
  },
  production: {
    username: "postgres",
    password: "foomtest1?",
    database: "foom_inventory_prod",
    host: "127.0.0.1",
    dialect: "postgres",
  },
};
