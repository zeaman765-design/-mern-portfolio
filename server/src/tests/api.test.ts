process.env.NODE_ENV = 'test';

import assert from 'node:assert/strict';
import http from 'node:http';
import { AddressInfo } from 'node:net';
import { createApp } from '../app';
import { env } from '../config/env';
import { isMailerConfigured } from '../config/mailer';

env.NODE_ENV = 'test';

async function runTests(): Promise<void> {
  const app = createApp();
  const server = http.createServer(app);

  await new Promise<void>((resolve) => {
    server.listen(0, '127.0.0.1', () => resolve());
  });

  const { port } = server.address() as AddressInfo;
  const baseUrl = `http://127.0.0.1:${port}/api`;

  try {
    // 1. Health endpoint + Helmet headers
    const healthRes = await fetch(`${baseUrl}/health`);
    assert.equal(healthRes.status, 200);
    assert.equal(healthRes.headers.get('x-content-type-options'), 'nosniff');
    const healthBody = (await healthRes.json()) as {
      success: boolean;
      status: string;
      services: { database: string; mailerConfigured: boolean };
    };
    assert.equal(healthBody.success, true);
    assert.equal(healthBody.status, 'ok');
    assert.equal(healthBody.services.database, 'not_configured');
    assert.equal(healthBody.services.mailerConfigured, false);
    assert.equal(isMailerConfigured(), false);

    // Verify Resend remains enabled outside test mode when configured
    env.NODE_ENV = 'development';
    const devConfigured = isMailerConfigured();
    env.NODE_ENV = 'test';
    assert.equal(
      devConfigured,
      Boolean(env.RESEND_API_KEY) && Boolean(env.CONTACT_RECEIVER_EMAIL)
    );
    assert.equal(isMailerConfigured(), false);

    console.log('✓ GET /api/health & Helmet headers passed');

    // 2. Projects list (fallback mode, only Student Management System In Progress)
    const projectsRes = await fetch(`${baseUrl}/projects`);
    assert.equal(projectsRes.status, 200);
    const projectsBody = (await projectsRes.json()) as {
      success: boolean;
      source: string;
      count: number;
      data: Array<{ title: string; slug: string; status: string }>;
    };
    assert.equal(projectsBody.success, true);
    assert.equal(projectsBody.source, 'fallback');
    assert.equal(projectsBody.count, 1);
    assert.equal(projectsBody.data[0].title, 'Student Management System');
    assert.equal(projectsBody.data[0].status, 'In Progress');
    console.log('✓ GET /api/projects passed');

    // 3. Project by valid slug
    const singleRes = await fetch(`${baseUrl}/projects/student-management-system`);
    assert.equal(singleRes.status, 200);
    const singleBody = (await singleRes.json()) as {
      success: boolean;
      data: { slug: string; status: string };
    };
    assert.equal(singleBody.success, true);
    assert.equal(singleBody.data.slug, 'student-management-system');
    assert.equal(singleBody.data.status, 'In Progress');
    console.log('✓ GET /api/projects/:slug (found) passed');

    // 4. Project by non-existent valid slug -> 404
    const notFoundProjRes = await fetch(`${baseUrl}/projects/missing-project`);
    assert.equal(notFoundProjRes.status, 404);
    const notFoundProjBody = (await notFoundProjRes.json()) as { success: boolean };
    assert.equal(notFoundProjBody.success, false);
    console.log('✓ GET /api/projects/:slug (404) passed');

    // 5. Project by invalid slug format -> 400 Zod validation error
    const invalidSlugRes = await fetch(`${baseUrl}/projects/INVALID_SLUG!`);
    assert.equal(invalidSlugRes.status, 400);
    const invalidSlugBody = (await invalidSlugRes.json()) as {
      success: boolean;
      message: string;
      errors: Array<{ field: string; message: string }>;
    };
    assert.equal(invalidSlugBody.success, false);
    assert.equal(invalidSlugBody.message, 'Validation failed');
    assert.ok(invalidSlugBody.errors.length > 0);
    console.log('✓ GET /api/projects/:slug (Zod 400 validation) passed');

    // 6. Contact form validation failure -> 400
    const badContactRes = await fetch(`${baseUrl}/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'A',
        email: 'not-an-email',
        subject: 'Hi',
        message: 'Short',
      }),
    });
    assert.equal(badContactRes.status, 400);
    const badContactBody = (await badContactRes.json()) as {
      success: boolean;
      message: string;
      errors: Array<{ field: string; message: string }>;
    };
    assert.equal(badContactBody.success, false);
    assert.equal(badContactBody.message, 'Validation failed');
    assert.equal(badContactBody.errors.length, 4);
    console.log('✓ POST /api/contact (Zod 400 validation) passed');

    // 7. Contact form valid payload when DB & email delivery unavailable -> 503 (never falsely reports email sent)
    const validContactPayload = {
      name: 'Test Visitor',
      email: 'visitor@example.com',
      subject: 'Portfolio Inquiry',
      message: 'Hello Zeamanuel, testing the contact endpoint validation and honest delivery response.',
    };
    const contactRes = await fetch(`${baseUrl}/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(validContactPayload),
    });
    assert.equal(contactRes.status, 503);
    const contactBody = (await contactRes.json()) as {
      success: boolean;
      data: { savedToDatabase: boolean; emailSent: boolean };
    };
    assert.equal(contactBody.success, false);
    assert.equal(contactBody.data.savedToDatabase, false);
    assert.equal(contactBody.data.emailSent, false);
    console.log('✓ POST /api/contact (honest 503 when DB & email delivery unavailable) passed');

    // 8. Rate limiter verification on POST /api/contact (limit: 5 per 15m; 2 requests sent so far)
    for (let i = 0; i < 3; i++) {
      await fetch(`${baseUrl}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(validContactPayload),
      });
    }
    const rateLimitedRes = await fetch(`${baseUrl}/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(validContactPayload),
    });
    assert.equal(rateLimitedRes.status, 429);
    console.log('✓ POST /api/contact rate limiting (429 on 6th request) passed');

    // 9. Unknown route -> 404 centralized handler
    const unknownRes = await fetch(`${baseUrl}/non-existent-endpoint`);
    assert.equal(unknownRes.status, 404);
    console.log('✓ Unknown route 404 handler passed');

    // 10. Malformed JSON -> 400 centralized handler
    const malformedRes = await fetch(`${baseUrl}/projects`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{bad json',
    });
    assert.equal(malformedRes.status, 400);
    console.log('✓ Malformed JSON 400 handler passed');

    console.log('\nAll 10 backend API tests passed!');
  } finally {
    await new Promise<void>((resolve) => server.close(() => resolve()));
  }
}

runTests().catch((error) => {
  console.error('API test suite failed:', error);
  process.exit(1);
});

