import { test, expect } from '@playwright/test';

test.describe('API Testing with Playwright Request Fixture', () => {

  // 1. GET Request (Fetch data)
  test('Should handle GET request', async ({ request }) => {
    const response = await request.get('/users/1');
    
    // Assertions
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);
    
    const body = await response.json();
    expect(body).toHaveProperty('id', 1);
    expect(body.username).toBeDefined();
  });

  // 2. POST Request (Create resource)
  test('Should handle POST request', async ({ request }) => {
    const response = await request.post('/users', {
      data: {
        name: 'John Doe',
        email: 'john.doe@example.com',
        role: 'admin'
      }
    });

    expect(response.status()).toBe(201);
    const body = await response.json();
    expect(body.name).toBe('John Doe');
  });

  // 3. PUT Request (Update / Replace resource)
  test('Should handle PUT request', async ({ request }) => {
    const response = await request.put('/users/1', {
      data: {
        id: 1,
        name: 'John Updated',
        email: 'john.update@example.com',
        role: 'user'
      }
    });

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.name).toBe('John Updated');
  });

  // 4. PATCH Request (Partial update)
  test('Should handle PATCH request', async ({ request }) => {
    const response = await request.patch('/users/1', {
      data: {
        role: 'superadmin'
      }
    });

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.role).toBe('superadmin');
  });

  // 5. DELETE Request (Remove resource)
  test('Should handle DELETE request', async ({ request }) => {
    const response = await request.delete('/users/1');
    
    // API might return 200, 202, or 204 No Content
    expect([200, 204]).toContain(response.status());
  });

  // 6. HEAD Request (Fetch headers only, no body)
  test('Should handle HEAD request', async ({ request }) => {
    const response = await request.head('/users');
    
    expect(response.status()).toBe(200);
    expect(response.headers()).toHaveProperty('content-type');
  });

  // 7. GET with Query Parameters
  test('Should handle GET with query parameters', async ({ request }) => {
    const response = await request.get('/users', {
      params: {
        page: 2,
        limit: 10,
        status: 'active'
      }
    });

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(Array.isArray(body.data)).toBeTruthy();
  });

  // 8. POST with Form Data (URL-Encoded or Multipart)
  test('Should handle Form Data submission', async ({ request }) => {
    const response = await request.post('/login', {
      form: {
        username: 'testuser',
        password: 'securepassword123'
      }
    });

    expect(response.status()).toBe(200);
  });

  // 9. POST with Multipart/File Upload
  test('Should handle file uploads', async ({ request }) => {
    // Note: Provide a valid buffer or use path to a physical local file
    const fileBuffer = Buffer.from('this is text file content');

    const response = await request.post('/users/avatar', {
      headers: {
        // Override global JSON header for this specific request
        'Content-Type': 'multipart/form-data', 
      },
      multipart: {
        fileField: {
          name: 'avatar.txt',
          mimeType: 'text/plain',
          buffer: fileBuffer,
        },
        userId: '123' // Additional text fields can be attached side-by-side
      }
    });

    expect(response.status()).toBe(200);
  });
});
