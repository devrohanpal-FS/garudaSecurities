const test = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');

// Load express app with test environment
process.env.NODE_ENV = 'test';
process.env.CONTACT_EMAIL = 'garudasecurityservices2026@gmail.com';
delete process.env.SMTP_HOST;
delete process.env.SMTP_USER;
delete process.env.SMTP_PASS;

const request = (server, method, path, body) =>
  new Promise((resolve, reject) => {
    const addr = server.address();
    const payload = body ? JSON.stringify(body) : null;
    const req = http.request(
      {
        hostname: '127.0.0.1',
        port: addr.port,
        path,
        method,
        headers: {
          'Content-Type': 'application/json',
          ...(payload ? { 'Content-Length': Buffer.byteLength(payload) } : {}),
        },
      },
      (res) => {
        let data = '';
        res.on('data', (chunk) => (data += chunk));
        res.on('end', () => {
          try {
            resolve({ status: res.statusCode, json: JSON.parse(data) });
          } catch {
            resolve({ status: res.statusCode, text: data });
          }
        });
      }
    );
    req.on('error', reject);
    if (payload) req.write(payload);
    req.end();
  });

test('Lead API validation, SMTP failure safety, and email delivery flow', async (t) => {
  const nodemailerModule = require('../config/nodemailer');
  const app = require('../server');
  const server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));

  t.after(() => server.close());

  await t.test('rejects honeypot spam submissions', async () => {
    const res = await request(server, 'POST', '/api/leads', {
      name: 'Spam Bot',
      phone: '9811122233',
      city: 'Delhi',
      propertyType: 'Home',
      service: 'CCTV Camera Installation',
      website: 'https://spam.example.com',
    });
    assert.equal(res.status, 400);
    assert.equal(res.json.success, false);
  });

  await t.test('rejects invalid Indian mobile numbers', async () => {
    const res = await request(server, 'POST', '/api/leads', {
      name: 'Amit Kumar',
      phone: '1234567890',
      city: 'Delhi',
      propertyType: 'Home',
      service: 'CCTV Camera Installation',
    });
    assert.equal(res.status, 400);
    assert.equal(res.json.success, false);
  });

  await t.test('rejects invalid email format', async () => {
    const res = await request(server, 'POST', '/api/leads', {
      name: 'Amit Kumar',
      phone: '9811122233',
      email: 'not-an-email',
      city: 'Delhi',
      propertyType: 'Home',
      service: 'CCTV Camera Installation',
    });
    assert.equal(res.status, 400);
    assert.equal(res.json.success, false);
  });

  await t.test('never returns fake success when SMTP is not configured', async () => {
    const res = await request(server, 'POST', '/api/leads', {
      name: 'Amit Kumar',
      phone: '+91 9811122233',
      email: 'amit@example.com',
      city: 'Delhi',
      propertyType: 'Home',
      service: 'CCTV Camera Installation',
      message: 'Need 4 cameras for home',
      sourcePage: '/cctv-installation/',
    });
    assert.equal(res.status, 503);
    assert.equal(res.json.success, false);
    assert.equal(res.json.code, 'EMAIL_NOT_CONFIGURED');
  });

  await t.test('delivers properly formatted email and prevents rapid duplicate submission', async () => {
    const sentMails = [];
    process.env.SMTP_HOST = 'smtp.gmail.com';
    process.env.SMTP_PORT = '587';
    process.env.SMTP_USER = 'garudasecurityservices2026@gmail.com';
    process.env.SMTP_PASS = 'test-configured-pass';

    // Stub createTransporter cleanly for isolated test verification
    const origCreate = nodemailerModule.createTransporter;
    nodemailerModule.createTransporter = () => ({
      sendMail: async (mailOptions) => {
        sentMails.push(mailOptions);
        return { messageId: 'verified-test-id' };
      },
    });

    // Reload leadController to pick up stub if destructured
    delete require.cache[require.resolve('../controllers/leadController')];
    const freshApp = require('express')();
    freshApp.use(require('express').json());
    freshApp.post('/api/leads', require('../controllers/leadController').createLead);
    const freshServer = http.createServer(freshApp);
    await new Promise((resolve) => freshServer.listen(0, '127.0.0.1', resolve));

    try {
      const res = await request(freshServer, 'POST', '/api/leads', {
        name: 'Rajesh Verma',
        phone: '9871234567',
        email: 'rajesh@example.com',
        city: 'Noida',
        propertyType: 'Warehouse',
        service: 'Warehouse CCTV',
        message: 'Need 16 cameras for warehouse loading bays',
        sourcePage: '/warehouse-cctv-installation/',
      });
      assert.equal(res.status, 201);
      assert.equal(res.json.success, true);
      assert.ok(sentMails.length >= 1);

      const adminMail = sentMails[0];
      assert.equal(adminMail.to, 'garudasecurityservices2026@gmail.com');
      assert.equal(adminMail.subject, 'New Customer Enquiry – Garuda Security Services');
      assert.match(adminMail.html, /Rajesh Verma/);
      assert.match(adminMail.html, /\+91 9871234567/);
      assert.match(adminMail.html, /rajesh@example\.com/);
      assert.match(adminMail.html, /Noida/);
      assert.match(adminMail.html, /Warehouse/);
      assert.match(adminMail.html, /Warehouse CCTV/);
      assert.match(adminMail.html, /Need 16 cameras for warehouse loading bays/);
      assert.match(adminMail.html, /\/warehouse-cctv-installation\//);

      // Duplicate rapid submission check
      const dupRes = await request(freshServer, 'POST', '/api/leads', {
        name: 'Rajesh Verma',
        phone: '9871234567',
        city: 'Noida',
        propertyType: 'Warehouse',
        service: 'Warehouse CCTV',
      });
      assert.equal(dupRes.status, 429);
      assert.equal(dupRes.json.success, false);
    } finally {
      nodemailerModule.createTransporter = origCreate;
      freshServer.close();
      delete process.env.SMTP_HOST;
      delete process.env.SMTP_USER;
      delete process.env.SMTP_PASS;
    }
  });
});
