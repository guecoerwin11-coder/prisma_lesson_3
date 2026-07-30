require("dotenv").config()
const express = require('express')
const bookRouter = require('./src/routes/routes')

const app = express()

app.use(express.json())
app.use("/books", bookRouter)

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`server running on: http://localhost:${PORT}`)
})