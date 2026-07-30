const express = require('express')
const router = express.Router()
const validate = require('../middleware/validation')
const bookSchema = require("../schema/bookSchema")
const {addBook, getBooks, getBook, updateBook, deleteBook} = require("../controllers/bookController")

router.get('/', getBooks)
router.get('/:id', getBook)
router.post('/',validate(bookSchema), addBook)
router.put('/:id', updateBook)
router.delete('/:id', deleteBook)

module.exports = router;