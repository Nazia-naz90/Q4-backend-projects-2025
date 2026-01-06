// models/product.model.js
const { sql } = require('drizzle-orm');
const { pgTable, uuid, varchar, text, index } = require('drizzle-orm/pg-core');

// Define the Products table
const productTable = pgTable(
  'products',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    name: varchar('name').notNull(),
    description: text('description').notNull(),
    categoryId: uuid('category_id').notNull(),
  },
  (table) => [
    index('name_index').using('gin', sql`to_tsvector('english', ${table.name})`),
  ]
);

module.exports = productTable;
