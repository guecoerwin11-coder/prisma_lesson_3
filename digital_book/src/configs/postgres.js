require('dotenv').config();
const { PrismaClient } = require('../../generated/prisma');
const { PrismaPg } = require('@prisma/adapter-pg');
const { Pool } = require('pg');

// 1. Create your PostgreSQL connection pool
const pool = new Pool({
    connectionString: process.env.DATABASE_URL
});

// 2. Create the driver adapter using the pool (CORRECTED)
const adapter = new PrismaPg(pool);

// 3. Instantiate the Prisma Client with the driver adapter (CORRECTED)
const prisma = new PrismaClient({ adapter: adapter });

// 4. Export the configured prisma instance
module.exports = prisma;
