import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { TextInput } from '@mantine/core';
import { PasswordInput } from '@mantine/core';
import { Button } from '@mantine/core';


function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    const user = JSON.parse(localStorage.getItem('user'));
    if (user && user.email === form.email && user.password === form.password) {
      localStorage.setItem('loggedIn', 'true');
      setError('');
      navigate('/products');
    } else {
      setError("Invalid credentials!");
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Login</h2>
      <input name="email" placeholder="Email" onChange={handleChange} required />
      <input name="password" type="password" placeholder="Password" onChange={handleChange} required />
      <button type="submit">Login</button>
      {error && <p style={{color: "red"}}>{error}</p>}
    </form>
  );
}

export default LoginPage;
