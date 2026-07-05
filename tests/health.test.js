const { test } = require('node:test');
const assert = require('node:assert/strict');
const { healthHandler } = require('../src/api/routes/health');

test('healthHandler — 200 ve status:ok döner', () => {
  let body = '';
  const req = {};
  const res = {
    json(data) { body = data; },
  };

  healthHandler(req, res);

  assert.equal(body.status, 'ok');
  assert.ok(body.timestamp);
});
