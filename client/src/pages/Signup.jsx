import { useState } from 'react';
import axios from 'axios';
import './Signup.css'; // Import the CSS file

const Signup = () => {
  const [form, setForm] = useState({ name: '', email: '', mobile: '', password: '', confirmPassword: '' });
  const [message, setMessage] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { name, email, mobile, password, confirmPassword } = form;

    if (!name || !email || !mobile || !password || !confirmPassword) return setMessage('All fields are required');
    if (!email.includes('@')) return setMessage('Invalid email format');
    if (!/^\d{10}$/.test(mobile)) return setMessage('Mobile must be 10 digits');
    if (password.length < 8 || !/[A-Z]/.test(password) || !/\d/.test(password)) return setMessage('Weak password');
    if (password !== confirmPassword) return setMessage('Passwords do not match');

    try {
      const res = await axios.post('http://127.0.0.1:5000/signup', { name, email, mobile, password });
      setMessage(res.data.message || 'Signup successful');
    } catch (err) {
      setMessage(err.response?.data || 'Signup failed');
    }
  };

  return (
    <div className="signup-container">
      <form onSubmit={handleSubmit} className="signup-form">
        <h2>Sign Up</h2>
        <input name="name" placeholder="Name" onChange={handleChange} />
        <input name="email" placeholder="Email" onChange={handleChange} />
        <input name="mobile" placeholder="Mobile" onChange={handleChange} />
        <input name="password" type="password" placeholder="Password" onChange={handleChange} />
        <input name="confirmPassword" type="password" placeholder="Confirm Password" onChange={handleChange} />
        <button type="submit">Sign Up</button>
        <p className="message">{message}</p>
      </form>
    </div>
  );
};

export default Signup;
