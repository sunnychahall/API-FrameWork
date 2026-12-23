
const http = require('http');

// Original test data
const initialUsers = [
  { id: 1, name: 'Sunny', role: 'Tester', email: 'sunny@test.com' },
  { id: 2, name: 'Alex', role: 'Developer', email: 'alex@test.com' },
  { id: 3, name: 'John', role: 'Manager', email: 'john@test.com' }
];

// Working copy of users
let users = structuredClone(initialUsers);

const products = [
  { id: 1, name: 'MacBook', price: 120000, category: 'Electronics' },
  { id: 2, name: 'iPhone', price: 80000, category: 'Electronics' },
  { id: 3, name: 'Shoes', price: 3000, category: 'Fashion' }
];

const posts = [
  { id: 1, title: 'Learning API Testing', body: 'Learning GET requests', userId: 1 },
  { id: 2, title: 'Learning Playwright', body: 'Learning API automation', userId: 2 }
];

const comments = [
  { id: 1, postId: 1, name: 'Sunny', body: 'Very useful post' },
  { id: 2, postId: 2, name: 'Alex', body: 'Great explanation' }
];

const server = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json');

  const url = new URL(req.url, 'http://localhost:3000');
  const path = url.pathname;

  // POST: Reset users to initial test data
  if (req.method === 'POST' && path === '/api/test/reset') {
    users = structuredClone(initialUsers);

    res.writeHead(200);
    return res.end(JSON.stringify({
      message: 'User test data reset successfully',
      users
    }));
  }

  // GET: Retrieve all users
  if (req.method === 'GET' && path === '/api/users') {
    res.writeHead(200);
    return res.end(JSON.stringify(users));
  }

  // GET: Retrieve a user by ID
  if (req.method === 'GET' && /^\/api\/users\/\d+$/.test(path)) {
    const id = Number(path.split('/')[3]);
    const user = users.find(user => user.id === id);

    if (!user) {
      res.writeHead(404);
      return res.end(JSON.stringify({ message: 'User not found' }));
    }

    res.writeHead(200);
    return res.end(JSON.stringify(user));
  }

  // POST: Create a new user
  if (req.method === 'POST' && path === '/api/users') {
    let requestBody = '';

    req.on('data', chunk => {
      requestBody += chunk;
    });

    req.on('end', () => {
      try {
        const userData = JSON.parse(requestBody);

        // Required field and email format validation
        if (
          typeof userData.name !== 'string' || !userData.name.trim() ||
          typeof userData.role !== 'string' || !userData.role.trim() ||
          typeof userData.email !== 'string' || !userData.email.trim() ||
          !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(userData.email)
        ) {
          res.writeHead(400);
          return res.end(JSON.stringify({
            message: 'Name, role and valid email are required'
          }));
        }

        const newUser = {
          id: Math.max(0, ...users.map(user => user.id)) + 1,
          name: userData.name,
          role: userData.role,
          email: userData.email
        };

        users.push(newUser);

        res.writeHead(201);
        return res.end(JSON.stringify(newUser));

      } catch (error) {
        res.writeHead(400);
        return res.end(JSON.stringify({
          message: 'Invalid JSON request body'
        }));
      }
    });

    return;
  }

  // PUT: Update an existing user
  if (req.method === 'PUT' && /^\/api\/users\/\d+$/.test(path)) {
    const id = Number(path.split('/')[3]);
    const user = users.find(user => user.id === id);

    if (!user) {
      res.writeHead(404);
      return res.end(JSON.stringify({ message: 'User not found' }));
    }

    let requestBody = '';

    req.on('data', chunk => {
      requestBody += chunk;
    });

    req.on('end', () => {
      try {
        const userData = JSON.parse(requestBody);

        if (
          typeof userData.name !== 'string' || !userData.name.trim() ||
          typeof userData.role !== 'string' || !userData.role.trim() ||
          typeof userData.email !== 'string' || !userData.email.trim()
        ) {
          res.writeHead(400);
          return res.end(JSON.stringify({
            message: 'Name, role and email are required'
          }));
        }

        user.name = userData.name;
        user.role = userData.role;
        user.email = userData.email;

        res.writeHead(200);
        return res.end(JSON.stringify(user));

      } catch (error) {
        res.writeHead(400);
        return res.end(JSON.stringify({
          message: 'Invalid JSON request body'
        }));
      }
    });

    return;
  }

  // PATCH: Partially update an existing user
  if (req.method === 'PATCH' && /^\/api\/users\/\d+$/.test(path)) {
    const id = Number(path.split('/')[3]);
    const user = users.find(user => user.id === id);

    if (!user) {
      res.writeHead(404);
      return res.end(JSON.stringify({ message: 'User not found' }));
    }

    let requestBody = '';

    req.on('data', chunk => {
      requestBody += chunk;
    });

    req.on('end', () => {
      try {
        const userData = JSON.parse(requestBody);

        const allowedFields = ['name', 'role', 'email'];
        const fields = Object.keys(userData);

        if (
          fields.length === 0 ||
          !fields.every(field => allowedFields.includes(field)) ||
          fields.some(field =>
            typeof userData[field] !== 'string' || !userData[field].trim()
          )
        ) {
          res.writeHead(400);
          return res.end(JSON.stringify({
            message: 'Provide valid name, role or email fields'
          }));
        }

        if (userData.name !== undefined) user.name = userData.name;
        if (userData.role !== undefined) user.role = userData.role;
        if (userData.email !== undefined) user.email = userData.email;

        res.writeHead(200);
        return res.end(JSON.stringify(user));

      } catch (error) {
        res.writeHead(400);
        return res.end(JSON.stringify({
          message: 'Invalid JSON request body'
        }));
      }
    });

    return;
  }

  // DELETE: Delete an existing user
  if (req.method === 'DELETE' && /^\/api\/users\/\d+$/.test(path)) {
    const id = Number(path.split('/')[3]);

    const userIndex = users.findIndex(user => user.id === id);

    if (userIndex === -1) {
      res.writeHead(404);
      return res.end(JSON.stringify({ message: 'User not found' }));
    }

    users.splice(userIndex, 1);

    res.writeHead(204);
    return res.end();
  }

  // GET: Retrieve all products
  if (req.method === 'GET' && path === '/api/products') {
    res.writeHead(200);
    return res.end(JSON.stringify(products));
  }

  // GET: Retrieve a product by ID
  if (req.method === 'GET' && /^\/api\/products\/\d+$/.test(path)) {
    const id = Number(path.split('/')[3]);
    const product = products.find(product => product.id === id);

    if (!product) {
      res.writeHead(404);
      return res.end(JSON.stringify({ message: 'Product not found' }));
    }

    res.writeHead(200);
    return res.end(JSON.stringify(product));
  }

  // GET: Retrieve all posts
  if (req.method === 'GET' && path === '/api/posts') {
    res.writeHead(200);
    return res.end(JSON.stringify(posts));
  }

  // GET: Retrieve all comments
  if (req.method === 'GET' && path === '/api/comments') {
    res.writeHead(200);
    return res.end(JSON.stringify(comments));
  }

  // 404: Unknown endpoint
  res.writeHead(404);
  return res.end(JSON.stringify({ message: 'Endpoint not found' }));
});

server.listen(3000, () => {
  console.log('Dummy API server running at http://localhost:3000');
});
