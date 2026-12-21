import { expect, it } from 'vitest';
import {
  databaseUnavailableResponse,
  errorResponse,
  isDatabaseUnavailableResponse,
} from './common';

it('identifies database outages without changing existing error envelopes', () => {
  expect(databaseUnavailableResponse()).toMatchObject({
    success: false,
    error: 'The service cannot connect to its database.',
    code: 'DATABASE_UNAVAILABLE',
  });
  expect(isDatabaseUnavailableResponse(databaseUnavailableResponse())).toBe(
    true
  );
  expect(isDatabaseUnavailableResponse(errorResponse('Another failure'))).toBe(
    false
  );
  expect(errorResponse('Another failure')).not.toHaveProperty('code');
});
