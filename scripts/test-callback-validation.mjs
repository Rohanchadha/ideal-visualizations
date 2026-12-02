// Offline validation tests for api/callback.js. SMTP is deliberately unset, so a
// request that passes validation stops at "Email service not configured" (500)
// and nothing is sent.
import assert from 'node:assert/strict';
import { test, before } from 'node:test';

for (const key of ['SMTP_HOST', 'SMTP_PORT', 'SMTP_USER', 'SMTP_PASS', 'SMTP_FROM', 'LEADS_TO']) delete process.env[key];

let handler;
before(async () => {
    ({ default: handler } = await import('../api/callback.js'));
});

let ipCounter = 0;
async function post(body) {
    const res = {
        statusCode: 200,
        payload: null,
        setHeader() {},
        status(code) { this.statusCode = code; return this; },
        json(payload) { this.payload = payload; return this; },
        end() { return this; },
    };
    ipCounter += 1;
    await handler({ method: 'POST', headers: { 'x-forwarded-for': `10.0.0.${ipCounter}` }, socket: {}, body }, res);
    return res;
}

const base = { name: 'Test', country: 'India', city: 'Amritsar', service: 'Turnkey Projects', phone: '+91 98765 43210', website: '' };

test('regular callbacks still require an email address', async () => {
    const res = await post(base);
    assert.equal(res.statusCode, 400);
    assert.deepEqual(res.payload.fields, ['email']);
});

test('calculator leads pass validation with name and phone only', async () => {
    const res = await post({ ...base, leadType: 'calculator' });
    assert.equal(res.statusCode, 500);
    assert.equal(res.payload.error, 'Email service not configured');
});

test('calculator leads still reject an invalid email or phone when given', async () => {
    const bad = await post({ ...base, leadType: 'calculator', email: 'not-an-email', phone: 'abc' });
    assert.equal(bad.statusCode, 400);
    assert.deepEqual(bad.payload.fields, ['phone', 'email']);
});
