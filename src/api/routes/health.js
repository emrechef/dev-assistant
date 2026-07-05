/**
 * Sağlık kontrolü endpoint'i — yük dengeleyiciler için.
 */

/**
 * @param {object} req
 * @param {object} res
 */
function healthHandler(req, res) {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
}

module.exports = { healthHandler };
