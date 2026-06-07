import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const logDir = path.join(__dirname, '../../logs');

if (!fs.existsSync(logDir)) {
  fs.mkdirSync(logDir, { recursive: true });
}

function formatLog(level, message, data = {}) {
  return JSON.stringify({
    timestamp: new Date().toISOString(),
    level,
    message,
    ...data,
  });
}

const logger = {
  info: (message, data) => {
    const log = formatLog('INFO', message, data);
    console.log(log);
    fs.appendFileSync(path.join(logDir, 'app.log'), log + '\n');
  },

  error: (error, data) => {
    const log = formatLog('ERROR', error.message, {
      stack: error.stack,
      ...data,
    });
    console.error(log);
    fs.appendFileSync(path.join(logDir, 'error.log'), log + '\n');
  },

  warn: (message, data) => {
    const log = formatLog('WARN', message, data);
    console.warn(log);
    fs.appendFileSync(path.join(logDir, 'app.log'), log + '\n');
  },
};

export default logger;
