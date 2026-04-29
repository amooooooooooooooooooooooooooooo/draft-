import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import '../styles/Navbar.css';

const Navbar = () => {
  const { user, logout, isManager } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="nav-brand">🗑️ Trash Surveillance System</div>
      
      <div className="nav-links">
        <Link to="/home">Photos</Link>
        <Link to="/upload">Upload</Link>
        <Link to="/my-flags">My Flags</Link>
        {isManager && <Link to="/dashboard">Analytics</Link>}
        
        <div className="user-info">
          Welcome, {user?.username}
          {isManager && ' (Manager)'}
        </div>
        
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
