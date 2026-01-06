// drizzle.config.js File
const { defineConfig } = require('drizzle-kit');
const config = defineConfig({
  out: './drizzle',
  schema: 'drizzle/schema.js',
  dialect: 'postgresql',
  dbCredentials: {
    url: "postgres://postgres:admin313588@localhost:5432/myDb",
  },
});

module.exports = config 