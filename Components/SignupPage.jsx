import React, { useState } from 'react';
import { TextInput } from '@mantine/core';
import { Button } from '@mantine/core';
import { PasswordInput } from '@mantine/core';


function SignupPage() {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match!");
      return;
    }
    localStorage.setItem('user', JSON.stringify(form));
    setError('');
    alert("Signup successful! Now go log in.");
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Signup</h2>
      <TextInput
      label="firstName"
      description="We need to identify you"
      placeholder="For example: John"
      required
      value={FormData.firstName}
        onChange={function(event){
            handleChange(event, 'firstName');}}
            className="mt-4"
    />
        <TextInput
      label="lastName"
      description="We need your last name"
      placeholder="For example: Doe"
      required
      value={FormData.lastName}
      onChange={function(event){
            handleChange(event, 'lastName');}}
            className="mt-4"
    />

        <TextInput
      label="email"
      description="We need to contact you with our latest offers"
      placeholder="for example:John@mail.com"
      required
      value={FormData.email}
      onChange={function(event){
            handleChange(event, 'email');}}
            type="email"
            className="mt-4"
    />
        <PasswordInput
      label="Create a password"
      description="We need to secure your account"
      placeholder="Enter your password"
      required
      value={FormData.password}
      onChange={function(event){
            handleChange(event, 'password');}}
            className="mt-4"
    />

        <PasswordInput
      label="confirmPassword"
      description="We need to confirm your password"
      placeholder="Enter your password again"
      required
      value={FormData.confirmPassword}
      onChange={function(event){
            handleChange(event, 'confirmPassword');}}
            className="mt-4"
    />    
    
                 <Button variant="filled" type="submit" className="mt-4">Button</Button>
      {error && <p style={{color: "red"}}>{error}</p>}
    </form>
  );
}

export default SignupForm;
