// A standalone teaching example. Run with Node 18+ using node room-review.mjs
// All data is fictional. A retained review still needs a human decision.
// This example cannot book a room and makes no network calls.
import assert from 'node:assert/strict';
import { isDeepStrictEqual } from 'node:util';

const reviewed = {
  booking: { id: 'B-101', from: 301, to: 302, rateAED: '640.00', nights: 1 },
  room302: { ready: true, assignedTo: null },
  room303: { cleaner: null },
};

function relevantFacts(state) {
  // For this one move, a staffing change in 303 has no bearing on 302.
  return { booking: state.booking, destination: state.room302 };
}

const cases = [
  ['No change', () => {}, 'retain'],
  ['302 taken', s => { s.room302.assignedTo = 'B-102'; }, 'review again'],
  ['303 assigned a cleaner', s => { s.room303.cleaner = 'H-01'; }, 'retain'],
  ['Rate changed', s => { s.booking.rateAED = '700.00'; }, 'review again'],
  ['302 status unavailable', s => { s.room302 = null; }, 'hold'],
];

const rows = cases.map(([change, applyChange, expected]) => {
  const now = structuredClone(reviewed);
  applyChange(now);
  const wholeRecord = isDeepStrictEqual(reviewed, now) ? 'retain' : 'review again';
  let focused = 'hold';
  if (typeof now.room302?.ready === 'boolean' && Object.hasOwn(now.room302, 'assignedTo')) {
    focused = isDeepStrictEqual(relevantFacts(reviewed), relevantFacts(now))
      ? 'retain' : 'review again';
  }
  assert.equal(focused, expected, change);
  assert.equal(wholeRecord, change === 'No change' ? 'retain' : 'review again', change);
  return { change, wholeRecord, focused };
});
console.table(rows);
