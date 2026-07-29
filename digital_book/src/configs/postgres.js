require('dotenv').config()
const {PrismaClient} = require('../../generated/prisma')
const {PrismaPg} = require('@prisma/adapter-pg')
const {Pool} = require('pg')

const pool = new Pool({
    connectionString: process.env.DATABASE_URL
})

const adapter = new PrismaClient(pool)
const prisma = new PrismaPg({adapter})

module.exports = prisma;