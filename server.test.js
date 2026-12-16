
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

  // Test 7: Delete an existing task
  test('DELETE /api/tasks/:id should delete a task', async () => {
    const created = await request(app)
      .post('/api/tasks')
      .send({ title: 'Task for delete test' });

    expect(created.status).toBe(201);

    const response = await request(app)
      .delete(`/api/tasks/${created.body.id}`);

    expect(response.status).toBe(200);

    const tasks = await request(app).get('/api/tasks');

    expect(tasks.body.some(task => task.id === created.body.id)).toBe(false);
  });

  // Test 8: Return 404 when deleting a missing task
  test('DELETE /api/tasks/:id should return 404 for a missing task', async () => {
    const response = await request(app)
      .delete('/api/tasks/999999999');

    expect(response.status).toBe(404);
  });


  // Test 9: Update task title
  test('PATCH /api/tasks/:id should update task title', async () => {
    const created = await request(app)
      .post('/api/tasks')
      .send({ title: 'Old Task Title' });

    const response = await request(app)
      .patch(`/api/tasks/${created.body.id}`)
      .send({ title: 'Updated Task Title' });

    expect(response.status).toBe(200);
    expect(response.body.title).toBe('Updated Task Title');
  });

  // Test 10: Reject empty updated title
  test('PATCH /api/tasks/:id should reject an empty title', async () => {
    const created = await request(app)
      .post('/api/tasks')
      .send({ title: 'Original Task' });

    const response = await request(app)
      .patch(`/api/tasks/${created.body.id}`)
      .send({ title: '   ' });

    expect(response.status).toBe(400);
    expect(response.body.error).toBe('Task title is required');
  });

  // Test 11: Reject an empty update request
  test('PATCH /api/tasks/:id should reject an empty update', async () => {
    const response = await request(app)
      .patch('/api/tasks/1')
      .send({});

    expect(response.status).toBe(400);
    expect(response.body.error).toBe(
      'Provide a title or completed value to update'
    );
  });
});
afterAll(async () => {
  await pool.end();
});

