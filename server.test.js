
const request = require('supertest');
const { app, pool } = require('./app');

describe('TaskHub API Tests', () => {

  test('GET /api/health should return database status', async () => {
    const response = await request(app).get('/api/health');

    expect([200, 503]).toContain(response.status);

    if (response.status === 200) {
      expect(response.body.status).toBe('ok');
      expect(response.body.database).toBe('connected');
    }
  });

  test('GET /api/tasks should return an array', async () => {
    const response = await request(app).get('/api/tasks');

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

  test('POST /api/tasks should reject an empty title', async () => {
    const response = await request(app)
      .post('/api/tasks')
      .send({ title: '' });

    expect(response.status).toBe(400);
    expect(response.body.error).toBe('Task title is required');
  });

  test('PATCH /api/tasks/:id should reject non-boolean completed value', async () => {
    const response = await request(app)
      .patch('/api/tasks/1')
      .send({ completed: 'yes' });

    expect(response.status).toBe(400);
    expect(response.body.error).toBe('Completed must be a boolean value');
  });

});

afterAll(async () => {
  await pool.end();
});
