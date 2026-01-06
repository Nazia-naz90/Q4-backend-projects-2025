// models/category.model.js
const { pgTable, uuid, varchar, text } = require('drizzle-orm/pg-core');

// Define the Category table
const categoryTable = pgTable('category', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: varchar('name').notNull(),
  description: text('description').notNull(),
});

module.exports = categoryTable;
