/**
 * Basit API anahtarı doğrulama middleware'i.
 * Route handler'lardan ÖNCE uygulanmalı.
 */

const API_KEY_HEADER = 'x-api-key';

/**
 * @param {object} req
 * @param {object} res
 * @param {Function} next
 */
function authMiddleware(req, res, next) {
  const key = req.headers[API_KEY_HEADER];
  if (!key) {
    return res.status(401).json({ error: 'API anahtarı eksik' });
  }
  if (key !== process.env.API_KEY) {
    return res.status(403).json({ error: 'Geçersiz API anahtarı' });
  }
  next();
}

module.exports = authMiddleware;
