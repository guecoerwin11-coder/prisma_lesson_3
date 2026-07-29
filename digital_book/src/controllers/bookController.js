const prisma = require('../configs/postgres')

const addBook = async (req, res) => {
    try{
        const {title, description, price, stock, genre} = req.body;

        const newBook = await prisma.book.create({
            data: {
                title: title,
                description: description,
                price: parseFloat(price),
                stock: parseInt(stock),
                genre: genre
            }
        });

        res.status(201).json({message: "new book added!", data: newBook})
    }catch(err){
        res.status(500).json({message: err.message})
    }
}