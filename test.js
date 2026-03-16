async function testAPI() {
  try {
    // Test register with timestamp to avoid duplicate
    const timestamp = Date.now();
    console.log('Testing user registration...');
    const registerResponse = await fetch('http://localhost:5000/auth/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: 'John Doe',
        email: `john${timestamp}@example.com`,
        password: 'password123'
      }),
    });
    const registerData = await registerResponse.json();
    console.log('Register response:', registerData);

    if (registerData.token) {
      // Test login
      console.log('\nTesting user login...');
      const loginResponse = await fetch('http://localhost:5000/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: `john${timestamp}@example.com`,
          password: 'password123'
        }),
      });
      const loginData = await loginResponse.json();
      console.log('Login response:', loginData);

      // Test creating a task
      console.log('\nTesting task creation...');
      const taskResponse = await fetch('http://localhost:5000/tasks', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${loginData.token}`
        },
        body: JSON.stringify({
          title: 'Test Task',
          description: 'This is a test task',
          status: 'todo',
          assignedTo: loginData.user.id
        }),
      });
      const taskData = await taskResponse.json();
      console.log('Task creation response:', taskData);
    }
  } catch (error) {
    console.error('Test failed:', error.message);
  }
}

testAPI();