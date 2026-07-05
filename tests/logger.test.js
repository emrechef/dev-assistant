const { test } = require('node:test');
const assert = require('node:assert/strict');
const logger = require('../src/utils/logger');

test('logger.info — hata fırlatmaz', () => {
  assert.doesNotThrow(() => logger.info('test mesajı'));
});

test('logger.warn — hata fırlatmaz', () => {
  assert.doesNotThrow(() => logger.warn('uyarı mesajı'));
});

test('logger.error — hata fırlatmaz', () => {
  assert.doesNotThrow(() => logger.error('hata mesajı'));
});
