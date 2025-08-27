require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cors = require('cors');
const crypto = require('crypto');



const Role = require('./models/role');
const User = require('./models/user');
const PaymentTransaction = require('./models/paymentdetails');


const app = express();
app.use(express.json());
app.use(cors()); 

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

// 🔐 Login Route
app.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email }).populate('role');
    if (!user) return res.status(404).send('User not found');

    const isMatch = bcrypt.compareSync(password, user.passwordHash);
    if (!isMatch) return res.status(401).send('Invalid credentials');

    const token = jwt.sign(
      { userId: user._id, role: user.role.roleName },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );

    res.json({
      message: '✅ Login successful',
      token,
      user: {
        name: user.name,
        email: user.email,
        role: user.role.roleName
      }
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).send('Server error');
  }
});


app.post('/signup', async (req, res) => {
  const { name, email, mobile, password } = req.body;

  // Server-side validation
  if (!name || !email || !mobile || !password) return res.status(400).send('All fields required');
  if (!email.includes('@')) return res.status(400).send('Invalid email');
  if (!/^\d{10}$/.test(mobile)) return res.status(400).send('Invalid mobile');
  if (password.length < 8 || !/[A-Z]/.test(password) || !/\d/.test(password)) return res.status(400).send('Weak password');

  const existing = await User.findOne({ email });
  if (existing) return res.status(400).send('Email already registered');

  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.createHash('sha256').update(password + salt).digest('hex');

  const newUser = new User({ name, email, mobile, salt, passwordHash: hash, role: 'Citizen' });
  await newUser.save();

  res.send({ message: 'Signup successful' });
});




app.post('/auth/logout', (req, res) => {
  res.clearCookie('refreshToken', { path: '/auth/refresh' });
  console.log('👋 User logged out — refreshToken cleared');
  res.send('Logged out successfully refresh token cleared');
});


app.post('/auth/forgot', async (req, res) => {
  const { email } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(404).send('User not found');

  const token = crypto.randomBytes(32).toString('hex');
  const expires = Date.now() + 15 * 60 * 1000; // 15 min TTL

  user.resetToken = token;
  user.resetTokenExpiry = expires;
  await user.save();

  console.log(`📧 Reset token for ${email}: ${token}`);
  res.send('Reset token issued');
});


app.post('/api/payments', async (req, res) => {
  try {
    const payment = new PaymentTransaction(req.body);
    const saved = await payment.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});
// 🧪 Health Check
app.get('/', (req, res) => res.send('GovTech backend is running'));

app.listen(5000, () => console.log('🚀 Server listening on port 5000'));
