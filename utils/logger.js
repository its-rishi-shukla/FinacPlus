const fs = require('fs');
const path = require('path');

const logDir = path.join(__dirname, '..', 'log');

if (!fs.existsSync(logDir)) {
  fs.mkdirSync(logDir);
}

const logFile = path.join(logDir, 'app.log');

const logger = {
  info: (message) => {
    const timestamp = new Date().toISOString();
    const logMessage = `[${timestamp}] INFO: ${message}\n`;
    fs.appendFileSync(logFile, logMessage);
  },
  error: (message, error) => {
    const timestamp = new Date().toISOString();
    const logMessage = `[${timestamp}] ERROR: ${message} - ${error ? error.message : 'Unknown'}\n`;
    fs.appendFileSync(logFile, logMessage);
  }
};

module.exports = logger;
