import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, AuthContext } from './context/AuthContext';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import PhotoBrowser from './pages/PhotoBrowser';
import MyFlags from './pages/MyFlags';
import Dashboard from './pages/Dashboard';
import UploadPhoto from './pages/UploadPhoto';
import './App.css';

const AppRoutes = () => {
  const { isAuthenticated } = React.useContext(AuthContext);

  return (
    <>
      {isAuthenticated && <Navbar />}
      <Routes>
        <Route path="/login" element={<Login />} />
        
        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <PhotoBrowser />
            </ProtectedRoute>
          }
        />

        <Route
          path="/upload"
          element={
            <ProtectedRoute>
              <UploadPhoto />
            </ProtectedRoute>
          }
        />
        
        <Route
          path="/my-flags"
          element={
            <ProtectedRoute>
              <MyFlags />
            </ProtectedRoute>
          }
        />
        
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute requiredRole={1}>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        
        <Route path="/" element={<Navigate to="/home" />} />
      </Routes>
    </>
  );
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </Router>
  );
}

export default App;
