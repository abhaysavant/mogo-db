const app = require('./app');
const performDatabaseConnection = require('./config/db');

const ENV_PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await performDatabaseConnection();
        
        app.listen(ENV_PORT, () => {
            console.log(`[+] Application logic serving traffic on port ${ENV_PORT}`);
        });

    } catch (criticalFailure) {
        console.error('[-] Critical Boot Failure:', criticalFailure.message);
        process.exit(1);
    }
};

startServer();
