const fs = require('fs');

exports.loggerMiddleware = function (req, res, next) {
    const log = `[${new Date().toISOString()}] ${req.method} ${req.originalUrl}\n`;
    fs.appendFileSync('log.txt', log, 'utf-8');
    console.log(log.trim());
    next();
};
