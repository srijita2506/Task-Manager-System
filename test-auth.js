const mongoose = require('mongoose');
const User = require('./models/User');
const bcrypt = require('bcryptjs');
require('dotenv').config();

async function testAuth() {
  try {
    // Connect to database
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to database');

    // Clear existing users for clean test
    await User.deleteMany({});
    console.log('Cleared existing users');

    // Register a new user (hash password manually like controller does)
    const password = 'password123';
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = new User({
      name: 'Test User',
      email: 'test@example.com',
      password: hashedPassword
    });

    await user.save();
    console.log('User registered successfully');
    console.log('User ID:', user._id);
    console.log('Password hashed:', user.password.startsWith('$2b$'));

    // Test login
    const foundUser = await User.findOne({ email: 'test@example.com' });
    if (foundUser) {
      console.log('User found in database');
      const isMatch = await foundUser.comparePassword('password123');
      console.log('Password match result:', isMatch);

      const wrongMatch = await foundUser.comparePassword('wrongpassword');
      console.log('Wrong password match result:', wrongMatch);
    }

    await mongoose.disconnect();
    console.log('Test completed successfully!');

  } catch (error) {
    console.error('Error:', error.message);
    console.error(error.stack);
  }
}

testAuth();