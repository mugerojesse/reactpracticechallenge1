import React from 'react';
import { useNavigate } from 'react-router-dom';

function Header() {
  const navigate = useNavigate();

  function handleSignout() {
    localStorage.removeItem('loggedIn'); // Forget the login
    navigate('/login'); // Go to Login page
  }

  const isLoggedIn = localStorage.getItem('loggedIn') === 'true';

  return (
    <header>
      <div>
        <h1>Rwenzori Online Sports Shop</h1>
        <p>Your one-stop shop for all outdoor gear in Uganda</p>
      </div>
      <nav>
        <a href="/login">Login</a> | 
        <a href="/signup">Signup</a> | 
        <a href="/products">Products</a>
        {isLoggedIn && (
          <>
            {' | '}
            <button onClick={handleSignout}>Signout</button>
          </>
        )}
      </nav>
    </header>
  );
}

export default Header;


