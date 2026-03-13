const validateTaskInput = (req, res, next) => {
    const { title, description, priority } = req.body;

    const missingFields = [];
    if (!title) missingFields.push('title');
    if (!description) missingFields.push('description');
    if (!priority) missingFields.push('priority');

    if (missingFields.length > 0) {
        return res.status(400).json({
            success: false,
            message: `The following required fields are missing: ${missingFields.join(', ')}`,
        });
    }

    const allowedPriorities = ['low', 'medium', 'high'];
    if (!allowedPriorities.includes(priority.toLowerCase())) {
        return res.status(400).json({
            success: false,
            message: `Priority must be one of: ${allowedPriorities.join(', ')}. Received: ${priority}`,
        });
    }

    req.body.priority = priority.toLowerCase();
    next();
};

module.exports = {
    validateTaskInput,
};
