import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { GoogleOAuthProvider } from '@react-oauth/google';
import Navbar from './components/navbar/Navbar';
import AppRoutes from './routes/AppRoutes';

const App = () => {
  // Already configured with correct Client ID
  const googleClientId = "5981875837-anelge901ndsmc0s12ns88gtthu30lc4.apps.googleusercontent.com"; 
  
  console.log("Initializing Google OAuth with client ID:", googleClientId);
  
  // Check if user is logged in
  const isLoggedIn = localStorage.getItem('userDetails') !== null;
  
  return (
    <GoogleOAuthProvider clientId={googleClientId}>
      <Router>
        <div className="min-h-screen flex flex-col">
          <AppRoutes />
        </div>
      </Router>
    </GoogleOAuthProvider>
  );
};

export default App;