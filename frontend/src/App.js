import React, { useState } from 'react';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import './App.css';

function App() {
    const [token, setToken] = useState(localStorage.getItem('token'));

    const logout = () => {
        localStorage.removeItem('token');
        setToken(null);
    };

    return (
        <div className="container">
            <h1>Auth System</h1>
            {!token ? (
                <>
                    <Register />
                    <hr />
                    <Login setToken={setToken} />
                </>
            ) : (
                <>
                    <button className="logout-btn" onClick={logout}>Logout</button>
                    <Dashboard token={token} />
                </>
            )}
        </div>
    );
}

export default App;