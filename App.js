import React, { useState } from 'react';
import './App.css';
import Newsapp from './Component/Newsapp';
import Login from './Component/Login';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = (value) => {
    setIsLoggedIn(value);
  };

  return (
    <div>
      {isLoggedIn ? (
        <Newsapp />
      ) : (
        <Login onLogin={handleLogin} />
      )}
    </div>
  );
}

export default App;
