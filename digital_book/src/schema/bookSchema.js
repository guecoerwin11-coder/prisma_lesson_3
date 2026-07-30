const { z } = require('zod');

const bookSchema = z.object({
    title: z.string().min(1, "Title is required"),
    description: z.string().min(1, "Description is required"),
    author: z.string().min(1, "Author is required"), // 💡 ADDED: Enforces string validation for author
    price: z.coerce.number().positive("Price must be a positive number"),
    stock: z.coerce.number().int().nonnegative("Stock cannot be negative"),
    genre: z.array(z.string()).min(1, "At least one genre is required")
});

module.exports = bookSchema;
