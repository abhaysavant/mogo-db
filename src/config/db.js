const mongoose = require('mongoose');

const connectDatabase = async () => {
    try {
        const uri = process.env.MONGO_URL;
        if (!uri) {
            console.warn('Warning: MONGO_URL is not defined in the environment variables.');
        }
        await mongoose.connect(uri || 'mongodb://127.0.0.1:27017/taskmanager');
        console.log('Successfully established connection to MongoDB.');
    } catch (error) {
        console.error('Failed to connect to the database:', error.message);
        process.exit(1);
    }
};

module.exports = connectDatabase;
