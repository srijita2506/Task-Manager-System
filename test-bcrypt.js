const bcrypt = require('bcryptjs');

async function testBcrypt() {
  try {
    console.log('Testing bcrypt...');

    const password = 'password123';
    console.log('Original password:', password);

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    console.log('Hashed password:', hashedPassword);
    console.log('Starts with $2a$:', hashedPassword.startsWith('$2a$'));

    // Test comparison
    const isMatch = await bcrypt.compare(password, hashedPassword);
    console.log('Password match:', isMatch);

    const wrongMatch = await bcrypt.compare('wrongpassword', hashedPassword);
    console.log('Wrong password match:', wrongMatch);

    console.log('bcrypt test completed successfully!');

  } catch (error) {
    console.error('Error:', error.message);
  }
}

testBcrypt();