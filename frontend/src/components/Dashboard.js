import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Dashboard = ({ token }) => {
    const [message, setMessage] = useState('');
    const [adminData, setAdminData] = useState('');

    useEffect(() => {
        // General protected route
        axios.get('http://localhost:5000/api/data/profile', {
            headers: { Authorization: `Bearer ${token}` }
        }).then(res => setMessage(res.data.message))
          .catch(err => setMessage("Access Denied"));
    }, [token]);

    const fetchAdminData = () => {
        axios.get('http://localhost:5000/api/data/admin-dashboard', {
            headers: { Authorization: `Bearer ${token}` }
        }).then(res => setAdminData(res.data.message))
          .catch(err => setAdminData("Forbidden: Admins Only"));
    };

    return (
        <div>
            <h2>Dashboard</h2>
            <p>User Info: {message}</p>
            <button onClick={fetchAdminData}>Access Admin Panel</button>
            {adminData && <p style={{ color: 'red' }}>{adminData}</p>}
        </div>
    );
};

export default Dashboard;