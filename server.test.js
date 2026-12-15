
const request = require('supertest');
const { app, pool } = require('./app');

describe('TaskHub API Tests', () => {

  // Test 1: Health check
  test('GET /api/health should return database status', async () => {
    const response = await request(app).get('/api/health');

    expect(response.status).toBe(200);
    expect(response.body.status).toBe('ok');
    expect(response.body.database).toBe('connected');
  });

  // Test 2: Get all tasks
  test('GET /api/tasks should return an array', async () => {
    const response = await request(app).get('/api/tasks');

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

  // Test 3: Reject empty task title
  test('POST /api/tasks should reject an empty title', async () => {
    const response = await request(app)
      .post('/api/tasks')
      .send({ title: '' });

    expect(response.status).toBe(400);
    expect(response.body.error).toBe('Task title is required');
  });

  // Test 4: Reject invalid completed value
  test('PATCH /api/tasks/:id should reject non-boolean completed value', async () => {
    const response = await request(app)
      .patch('/api/tasks/1')
      .send({ completed: 'yes' });

    expect(response.status).toBe(400);
    expect(response.body.error).toBe('Completed must be a boolean value');
  });

  // Test 5: Create a valid task
  test('POST /api/tasks should create a valid task', async () => {
    const response = await request(app)
      .post('/api/tasks')
      .send({ title: 'Automated Test Task' });

    expect(response.status).toBe(201);
    expect(response.body.title).toBe('Automated Test Task');
    expect(response.body).toHaveProperty('id');
  });

  // Test 6: Update task completion status
  test('PATCH /api/tasks/:id should update a task', async () => {
    const created = await request(app)
      .post('/api/tasks')
      .send({ title: 'Task for update test' });

    expect(created.status).toBe(201);

    const response = await request(app)
      .patch(`/api/tasks/${created.body.id}`)
      .send({ completed: true });

    expect(response.status).toBe(200);
    expect(response.body.completed).toBe(true);
  });

});

afterAll(async () => {
  await pool.end();
});
