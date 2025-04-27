import React, { useState } from "react";
import Logo from "../../../assets/logo.png"; // adjust path if needed
import { Link, useNavigate } from "react-router-dom"; // Import Link for navigation
import CustomAlert from "../../../components/CommonAlert/CommonAlert";
import axios from "axios";

const SignUpPage = () => {
  const navigate = useNavigate();

  const [FirstName, setFirstName] = useState("");
  const [LastName, setLastName] = useState("");
  const [Address, setAddress] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [Email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [Password, setPassword] = useState("");
  const [ConfirmPassword, setConfirmPassword] = useState("");

  const [showAlert, setShowAlert] = useState(false);
  const [alertDescription, setAlertDescription] = useState("");
  const [alertTopic, setAlertTopic] = useState("");
  const [buttonCount, setButtonCount] = useState(1);
  const [positiveButton, setPositiveButton] = useState(false);
  const [negartiveButton, setNegartiveButton] = useState(false);

  const handleSignUp = async () => {
    // Handle sign-up logic here
    console.log("Sign-up button clicked");
    if (
      FirstName === "" ||
      LastName === "" ||
      Address === "" ||
      phoneNumber === "" ||
      username === "" ||
      Password === "" ||
      ConfirmPassword === ""
    ) {
      console.log("Please fill in all the fields");

      setAlertTopic("Error");
      setAlertDescription("Please fill in all the fields");
      setShowAlert(true);
      setButtonCount(1);
      setNegartiveButton(true);
      setPositiveButton(false);

      return;
    }

    if (Password !== ConfirmPassword) {
      console.log("Passwords do not match");

      setAlertTopic("Error");
      setAlertDescription("Passwords do not match");
      setShowAlert(true);
      setButtonCount(1);
      setNegartiveButton(true);
      setPositiveButton(false);

      return;
    }

    const userData = {
      firstName: FirstName,
      lastName: LastName,
      address: Address,
      phoneNumber: phoneNumber,
      email: Email,
    };

    const payload = {
      username: username.trim(),
      password: Password.trim(),
      userData: JSON.stringify(userData),
    };

    try {
      const response = await axios.post("http://localhost:8080/users", payload);
      console.log("Food added successfully:", response.status);

      if (response.status === 200) {
        setAlertTopic("Success");
        setAlertDescription("Signup successful");
        setButtonCount(1);
        setShowAlert(true);
        setPositiveButton(true);
        setNegartiveButton(false);

        setTimeout(() => {
          navigate("/");
          setShowAlert(false);
        }, 1000);

        return;
      } else {
        setAlertTopic("Success");
        setAlertDescription("Something went wrong, please try again");
        setButtonCount(1);
        setShowAlert(true);
        setPositiveButton(false);
        setNegartiveButton(true);
        return;
      }
    } catch (error) {
      console.error("Error adding food:", error);

      setAlertTopic("Error");
      setAlertDescription("Server error. Please try again later.");
      setButtonCount(1);
      setShowAlert(true);
      setNegartiveButton(true);
      setPositiveButton(false);
    }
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
          className="flex flex-row w-full h-[80px] shadow-md pb-6 pt-6"
          style={{ backgroundColor: "#205781" }}
        >
          <div className="flex flex-1 justify-center items-center">
            <img src={Logo} alt="Logo" className="h-[60px]" />
          </div>
        </div>

        {/* Wording Section */}
        <div className="flex justify-center h-[100px] items-center pb-6 pt-6">
          <h1 className="text-primary text-3xl font-bold text-center">
            Make the most of your professional life
          </h1>
        </div>

        {/* Sign-Up Form */}
        <div className="flex-1 m-0 flex justify-center items-center pt-6 pb-6">
          <div className="w-full max-w-md mx-auto bg-secondary p-8 rounded-lg shadow-lg">
            <h1 className="text-black text-3xl font-bold text-center mb-6">
              Sign Up
            </h1>

            {/* Input Fields - Display in Two Columns */}
            <div className="grid grid-cols-2 gap-4 mb-4 ">
              {/* First Name Field */}
              <input
                onChange={(e) => setFirstName(e.target.value)}
                type="text"
                placeholder="First Name"
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              {/* Last Name Field */}
              <input
                onChange={(e) => setLastName(e.target.value)}
                type="text"
                placeholder="Last Name"
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              {/* Address Field */}
              <input
                onChange={(e) => setAddress(e.target.value)}
                type="text"
                placeholder="Address"
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              {/* Phone Number Field */}
              <input
                onChange={(e) => setPhoneNumber(e.target.value)}
                type="text"
                maxLength={10}
                placeholder="Phone Number"
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Username Field */}
            <input
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              placeholder="Email"
              className="w-full p-3 mb-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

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
              className="w-full p-3 mb-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            {/* Confirm Password Field */}
            <input
              onChange={(e) => setConfirmPassword(e.target.value)}
              type="password"
              placeholder="Confirm Password"
              className="w-full p-3 mb-6 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            {/* Submit Button */}
            <button
              className="w-full py-3 mb-4 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none"
              onClick={handleSignUp}
            >
              Sign Up
            </button>

            {/* Login Link */}
            <p className="text-center text-sm text-gray-600">
              Already have an account?{" "}
              <Link
                to="/" // Correctly use Link to navigate to the login page
                className="text-blue-600 cursor-pointer hover:underline"
              >
                Log In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default SignUpPage;
