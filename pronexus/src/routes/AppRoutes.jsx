import React from 'react';
import { Routes, Route } from 'react-router-dom';
import LoginScreen from '../pages/userLogin/loginPage/loginPage';
import SignUpPage from '../pages/userLogin/signUpPage/signUpPage';
import UserDetailProfile from '../pages/profilePages/userDetailProfile';
import UserProfile from '../pages/profilePages/userProfile';


const AppRoutes = () => {
  return (
    <Routes>


      <Route path="/" element={<LoginScreen />} />
      <Route path="/signup" element={<SignUpPage />} />
      <Route path="/UserDetailProfile" element={<UserDetailProfile />} />
      <Route path="/userProfile" element={<UserProfile />} />
      
      {/* <Route path="/contact" element={<Contact />} />  */}
    </Routes>
  );
};

export default AppRoutes;
