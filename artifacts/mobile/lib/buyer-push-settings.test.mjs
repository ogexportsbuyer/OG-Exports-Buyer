import assert from 'node:assert/strict';
import test from 'node:test';
import { buyerRemotePushSupported } from './buyer-push-settings.ts';

test('remote push requires an installed native app, not Expo Go or web', () => {
  assert.equal(buyerRemotePushSupported('ios', true), false);
  assert.equal(buyerRemotePushSupported('android', true), false);
  assert.equal(buyerRemotePushSupported('ios', false), true);
  assert.equal(buyerRemotePushSupported('android', false), true);
  assert.equal(buyerRemotePushSupported('web', false), false);
});
