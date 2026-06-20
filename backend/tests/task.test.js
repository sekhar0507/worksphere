const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../server');
const User = require('../models/User');
const Task = require('../models/Task');

const TEST_DB_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/worksphere_test';

let authToken;
let userId;
let taskId;

const testUser = {
  name: 'Task Test User',
  email: 'tasktest@test.com',
  password: 'test123456'
};

const validTask = {
  title: 'Test Task Title',
  description: 'This is a valid task description for testing purposes minimum chars',
  status: 'Pending'
};

beforeAll(async () => {
  if (mongoose.connection.readyState === 0) {
    await mongoose.connect(TEST_DB_URI);
  }

  // Clean up and create test user
  await User.deleteMany({ email: testUser.email });
  await Task.deleteMany({});

  const res = await request(app)
    .post('/api/auth/register')
    .send(testUser);

  authToken = res.body.token;
  userId = res.body.user.id;
});

afterAll(async () => {
  await User.deleteMany({ email: testUser.email });
  await Task.deleteMany({});
  await mongoose.connection.close();
});

describe('Task API', () => {

  // ==================== CREATE TASK ====================

  describe('POST /api/tasks', () => {
    it('should create a task successfully', async () => {
      const res = await request(app)
        .post('/api/tasks')
        .set('Authorization', `Bearer ${authToken}`)
        .send(validTask);

      expect(res.status).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.task.title).toBe(validTask.title);
      expect(res.body.task.status).toBe('Pending');
      taskId = res.body.task._id;
    });

    it('should fail without authentication', async () => {
      const res = await request(app)
        .post('/api/tasks')
        .send(validTask);

      expect(res.status).toBe(401);
    });

    it('should fail with short title', async () => {
      const res = await request(app)
        .post('/api/tasks')
        .set('Authorization', `Bearer ${authToken}`)
        .send({ ...validTask, title: 'AB' });

      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
    });

    it('should fail with short description', async () => {
      const res = await request(app)
        .post('/api/tasks')
        .set('Authorization', `Bearer ${authToken}`)
        .send({ ...validTask, description: 'Too short' });

      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
    });

    it('should fail with invalid status', async () => {
      const res = await request(app)
        .post('/api/tasks')
        .set('Authorization', `Bearer ${authToken}`)
        .send({ ...validTask, status: 'Invalid' });

      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
    });

    it('should fail without title', async () => {
      const res = await request(app)
        .post('/api/tasks')
        .set('Authorization', `Bearer ${authToken}`)
        .send({ description: validTask.description });

      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
    });
  });

  // ==================== GET TASKS ====================

  describe('GET /api/tasks', () => {
    it('should get all tasks for authenticated user', async () => {
      const res = await request(app)
        .get('/api/tasks')
        .set('Authorization', `Bearer ${authToken}`);

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(Array.isArray(res.body.tasks)).toBe(true);
      expect(res.body.total).toBeGreaterThanOrEqual(1);
    });

    it('should support pagination', async () => {
      const res = await request(app)
        .get('/api/tasks?page=1&limit=5')
        .set('Authorization', `Bearer ${authToken}`);

      expect(res.status).toBe(200);
      expect(res.body.page).toBe(1);
      expect(res.body.limit).toBe(5);
    });

    it('should support filtering by status', async () => {
      const res = await request(app)
        .get('/api/tasks?status=Pending')
        .set('Authorization', `Bearer ${authToken}`);

      expect(res.status).toBe(200);
      res.body.tasks.forEach(task => {
        expect(task.status).toBe('Pending');
      });
    });

    it('should support search', async () => {
      const res = await request(app)
        .get('/api/tasks?search=Test')
        .set('Authorization', `Bearer ${authToken}`);

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
    });

    it('should fail without authentication', async () => {
      const res = await request(app).get('/api/tasks');

      expect(res.status).toBe(401);
    });
  });

  // ==================== GET TASK BY ID ====================

  describe('GET /api/tasks/:id', () => {
    it('should get a single task by ID', async () => {
      const res = await request(app)
        .get(`/api/tasks/${taskId}`)
        .set('Authorization', `Bearer ${authToken}`);

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.task._id).toBe(taskId);
    });

    it('should return 404 for non-existent task', async () => {
      const fakeId = new mongoose.Types.ObjectId();
      const res = await request(app)
        .get(`/api/tasks/${fakeId}`)
        .set('Authorization', `Bearer ${authToken}`);

      expect(res.status).toBe(404);
    });
  });

  // ==================== UPDATE TASK ====================

  describe('PUT /api/tasks/:id', () => {
    it('should update task status', async () => {
      const res = await request(app)
        .put(`/api/tasks/${taskId}`)
        .set('Authorization', `Bearer ${authToken}`)
        .send({ status: 'Completed' });

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.task.status).toBe('Completed');
    });

    it('should update task title and description', async () => {
      const res = await request(app)
        .put(`/api/tasks/${taskId}`)
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          title: 'Updated Task Title',
          description: 'This is an updated description that is long enough for validation'
        });

      expect(res.status).toBe(200);
      expect(res.body.task.title).toBe('Updated Task Title');
    });

    it('should fail with invalid status', async () => {
      const res = await request(app)
        .put(`/api/tasks/${taskId}`)
        .set('Authorization', `Bearer ${authToken}`)
        .send({ status: 'BadStatus' });

      expect(res.status).toBe(400);
    });

    it('should return 404 for non-existent task', async () => {
      const fakeId = new mongoose.Types.ObjectId();
      const res = await request(app)
        .put(`/api/tasks/${fakeId}`)
        .set('Authorization', `Bearer ${authToken}`)
        .send({ status: 'Completed' });

      expect(res.status).toBe(404);
    });
  });

  // ==================== GET STATS ====================

  describe('GET /api/tasks/stats', () => {
    it('should return task statistics', async () => {
      const res = await request(app)
        .get('/api/tasks/stats')
        .set('Authorization', `Bearer ${authToken}`);

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.stats).toHaveProperty('total');
      expect(res.body.stats).toHaveProperty('pending');
      expect(res.body.stats).toHaveProperty('inProgress');
      expect(res.body.stats).toHaveProperty('completed');
    });
  });

  // ==================== DELETE TASK ====================

  describe('DELETE /api/tasks/:id', () => {
    it('should delete a task', async () => {
      const res = await request(app)
        .delete(`/api/tasks/${taskId}`)
        .set('Authorization', `Bearer ${authToken}`);

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
    });

    it('should return 404 for already deleted task', async () => {
      const res = await request(app)
        .delete(`/api/tasks/${taskId}`)
        .set('Authorization', `Bearer ${authToken}`);

      expect(res.status).toBe(404);
    });
  });
});
