const validate = (schema) => (req, res, next) => {
    try {
        const result = schema.safeParse(req.body);

        // 💡 FIX: Safely return an error response and STOP execution if validation fails
        if (!result.success) {
            return res.status(400).json({
                message: "Validation failed",
                errors: result.error.flatten().fieldErrors // Corrected to fieldErrors
            });
        }

        // Only assign data if safeParse was completely successful
        req.body = result.data;
        next();
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

module.exports = validate;
