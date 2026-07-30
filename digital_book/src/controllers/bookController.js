const prisma = require('../configs/postgres');


const addBook = async (req, res) => {
    try {
        // 💡 ADDED: Destructured 'author' out of the request body
        const { title, price, stock, genre, author } = req.body;

        const newBook = await prisma.book.create({
            data: {
                title,
                price: price !== undefined ? parseFloat(price) : undefined, 
                stock: stock !== undefined ? parseInt(stock) : undefined,   
                genre,
                author // 💡 ADDED: Forwarding author to Prisma
            }
        });

        res.status(201).json({ message: "new book added!", data: newBook });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};


const getBooks = async (req, res) => {
    try {
        const { genre } = req.query;
        let whereClause = {};

        if (genre) {
            const genreString = String(genre).trim();

            if (genreString.includes(',')) {
                const arrayGenre = genreString.split(',').map(g => g.trim());
                // 💡 FIXED: Wrapped 'hasEvery' inside the specific target column 'genre'
                whereClause = {
                    genre: {
                        hasEvery: arrayGenre
                    }
                };
            } else {
                whereClause = {
                    genre: {
                        has: genreString 
                    }
                };
            }
        }

        const books = await prisma.book.findMany({
            where: whereClause
        });

        res.status(200).json(books);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const getBook = async (req, res) => {
    try {
        const bookId = parseInt(req.params.id);

        // Fail-safe handling for invalid integer ID queries
        if (isNaN(bookId)) {
            return res.status(400).json({ message: "Invalid book ID format supplied." });
        }

        const b = await prisma.book.findUnique({
            where: { id: bookId }
        });

        if (!b) return res.status(404).json({ message: 'no book found' });

        res.status(200).json(b);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const deleteBook = async (req, res) => {
    try {
        const bookId = parseInt(req.params.id);

        if (isNaN(bookId)) {
            return res.status(400).json({ message: "Invalid book ID format supplied." });
        }

        // 💡 FIXED: Resolved spelling typo from 'wheere' to 'where'
        const b = await prisma.book.delete({
            where: { id: bookId }
        });

        res.status(200).json({ message: 'book successfully deleted!', data: b });
        
    } catch (err) {
        // 💡 FIXED: Safely intercepting Prisma's missing record code (P2025)
        if (err.code === 'P2025') {
            return res.status(404).json({ message: 'book is not found' });
        }
        res.status(500).json({ message: err.message });
    }
}; 

const updateBook = async (req, res) => {
    try {
        const bookId = parseInt(req.params.id);

        if (isNaN(bookId)) {
            return res.status(400).json({ message: "Invalid book ID format supplied." });
        }

        const { title,  price, stock, genre } = req.body;

        // 💡 FIXED: Build dynamic payload to protect fields from 'undefined' overrides
        const updateData = {};
        if (title !== undefined) updateData.title = title;
        if (price !== undefined) updateData.price = parseFloat(price);
        if (stock !== undefined) updateData.stock = parseInt(stock);
        if (genre !== undefined) updateData.genre = genre;

        const updatedBook = await prisma.book.update({
            where: { id: bookId },
            data: updateData
        });

        res.status(200).json({ message: 'book updated', data: updatedBook });
    } catch (err) {
        if (err.code === 'P2025') {
            return res.status(404).json({ message: "Book record not found" });
        }
        res.status(500).json({ message: err.message });
    }
};

module.exports = {
    addBook, getBooks, getBook, deleteBook, updateBook
};
