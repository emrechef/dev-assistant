/**
 * Basit konsol logger yardımcısı.
 */
const LEVELS = { info: 'INFO', warn: 'WARN', error: 'ERROR' };

/**
 * @param {'info'|'warn'|'error'} level
 * @param {string} message
 */
function log(level, message) {
  const label = LEVELS[level] ?? 'LOG';
  console[level](`[${label}] ${new Date().toISOString()} — ${message}`);
}

module.exports = {
  info: (msg) => log('info', msg),
  warn: (msg) => log('warn', msg),
  error: (msg) => log('error', msg),
};
