import React, { useEffect, useState } from "react";
import Logo from "../../../assets/logo.png"; // adjust path if needed
import { Link, useNavigate } from "react-router-dom";
import CustomAlert from "../../../components/CommonAlert/CommonAlert";

import axios from "axios";

const LoginPage = () => {
  const [showAlert, setShowAlert] = useState(false);
  const [alertDescription, setAlertDescription] = useState("");
  const [alertTopic, setAlertTopic] = useState("");
  const [buttonCount, setButtonCount] = useState(1);
  const [positiveButton, setPositiveButton] = useState(false);
  const [negartiveButton, setNegartiveButton] = useState(false);

  const [users, setUsers] = useState([]);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");


  const navigate = useNavigate(); // Hook for programmatic navigation


  useEffect( () => {
    fetchData();

  },[])
  useEffect(() => {},[username, password]);

  const fetchData = async () => {
    try {
      const response = await axios.get("http://localhost:8080/users");
      console.log("users ---->>>>>: ", response.data);
      setUsers(response.data);
    } catch (error) {
      console.log("Error: ", error);
      setAlertTopic("Error");
      setAlertDescription("Something went wrong, please try again");
      setShowAlert(true);
      setButtonCount(1);
      setNegartiveButton(true);
      setPositiveButton(false);
    }
  };

  const onclick_Login = () => {
    if (username === "" || password === "") {
      console.log("login button clicked");
      setAlertTopic("Error");
      setAlertDescription("Please fill in all the fields");
      setShowAlert(true);
      setButtonCount(1);
      setNegartiveButton(true);
      setPositiveButton(false);

      return;
    }
    // setAlertTopic("Error");
    // setAlertDescription("Invalid Credentials");
    // setShowAlert(true);
    // setButtonCount(1);
    // setNegartiveButton(true);
    // setPositiveButton(false);


    // console.log("login button clicked");

    let user_name_trimed = username.trim();
    let password_trimed = password.trim();

    let check_user = users
      ? users.filter(
          (user) =>
            user.username === user_name_trimed &&
            user.password === password_trimed
        )
      : [];

      console.log("login button clicked", check_user);

    if (check_user.length > 0) {
      console.log("user login");
      //dispatch(UpdateUserName(username));
      localStorage.setItem("username", username);
      localStorage.setItem("userDetails", JSON.stringify(check_user));
     
      navigate("/UserDetailProfile");
    } else {
      console.log("user invalid");

      setAlertTopic("Error");
      setAlertDescription("Invalid username or password");
      setButtonCount(1);
      setShowAlert(true);
      setNegartiveButton(true);
      setPositiveButton(false);

      setUsername("");
      setPassword("");
    }
    // navigate("/dashboard"); 
  };

  return (
    <>
      {showAlert && (
        <CustomAlert
          alertvisible={showAlert}
          onPositiveAction={() => setShowAlert(false)}
          onNegativeAction={() => setShowAlert(false)}
          alertDescription={alertDescription}
          alertTitle={alertTopic}
          buttonCount={buttonCount}
          positiveButton={positiveButton}
          negartiveButton={negartiveButton}
        />
      )}
      {/* Outer Wrapper with White Background */}
      <div className="w-screen h-screen flex flex-col m-0 p-0 bg-white">
        {/* Header */}
        <div
          className="flex flex-row w-full h-[80px] shadow-md"
          style={{ backgroundColor: "#205781" }}
        >
          <div className="flex flex-1 justify-center items-center">
            <img src={Logo} alt="Logo" className="h-[60px]" />
          </div>
          <div className="flex flex-1 justify-center items-center"></div>
          <div className="flex flex-1 justify-center items-center"></div>
        </div>

        {/* Wording Section */}
        <div className="flex justify-center h-[100px] items-center">
          <h1 className="text-primary text-3xl font-bold text-center">
            Make the most of your professional life
          </h1>
        </div>

        {/* Login Form Section with bg-primary */}
        <div className="flex-1 flex justify-center items-center">
          <div className="w-[400px] mx-auto bg-secondary p-8 rounded-lg shadow-lg">
            {/* Form Heading */}
            <h1 className="text-white text-3xl font-bold text-center mb-6">
              Login
            </h1>

            {/* Username Field */}
            <input
              onChange={(e) => setUsername(e.target.value)}
              type="text"
              placeholder="Username"
              className="w-full p-3 mb-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            {/* Password Field */}
            <input
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              placeholder="Password"
              className="w-full p-3 mb-6 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            {/* Submit Button */}
            <button
              onClick={onclick_Login} // Handle login action
              className="w-full py-3 mb-4 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none"
            >
              Log In
            </button>

            {/* Sign Up Link */}
            <p className="text-center text-sm text-gray-600">
              Don't have an account?{" "}
              <Link
                to="/signup" // Correctly use Link to navigate to the Sign Up page
                className="text-blue-600 cursor-pointer hover:underline"
              >
                Sign Up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default LoginPage;
