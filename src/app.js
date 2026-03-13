const express = require('express');
const dotenv = require('dotenv');

dotenv.config();

const taskRoutes = require('./routes/taskRoutes');

const initializeApp = () => {
    const serverInstance = express();

    serverInstance.use(express.json());
    serverInstance.use(express.urlencoded({ extended: true }));

    serverInstance.use('/task', taskRoutes);

    serverInstance.use((req, res, next) => {
        res.status(404).json({
            success: false,
            message: `Route Not Found: ${req.originalUrl}`
        });
    });

    return serverInstance;
};

const app = initializeApp();

module.exports = app;
