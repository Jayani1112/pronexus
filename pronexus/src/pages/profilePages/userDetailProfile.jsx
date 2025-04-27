import React, { useState, useEffect } from "react";
import Logo from "../../assets/logo.png"; // Adjust the path if needed
import { useNavigate } from "react-router-dom"; // For navigation
import { Link } from "react-router-dom";
import { use } from "react";
import axios from "axios";

import CustomAlert from "../../components/CommonAlert/CommonAlert";

const UserDetailProfile = () => {
  // Parse the user data from localStorage
  const userData_LocalStorage = JSON.parse(localStorage.getItem("userDetails"));

  // If data is not available in localStorage, you can provide a fallback empty object
  const [userData, setUserData] = useState(
    JSON.parse(userData_LocalStorage[0].userData)
  );

  const [showAlert, setShowAlert] = useState(false);
  const [alertDescription, setAlertDescription] = useState("");
  const [alertTopic, setAlertTopic] = useState("");
  const [buttonCount, setButtonCount] = useState(1);
  const [positiveButton, setPositiveButton] = useState(false);
  const [negartiveButton, setNegartiveButton] = useState(false);

  const [id, setId] = useState(userData_LocalStorage[0].id);
  const [username, setUsername] = useState(userData_LocalStorage[0].username);
  const [Password, setPassword] = useState(userData_LocalStorage[0].password);
  const [firstName, setFirstName] = useState(userData.firstName);
  const [lastName, setLastName] = useState(userData.lastName);
  const [phoneNumber, setPhoneNumber] = useState(userData.phoneNumber);
  const [address, setAddress] = useState(userData.address);
  const [email, setEmail] = useState(userData.email);

  const navigate = useNavigate();

  // Update user data in the form fields
  const HandleSave = async () => {
    // Handle sign-up logic here
    console.log("Sign-up button clicked");
    if (
      firstName === "" ||
      lastName === "" ||
      address === "" ||
      phoneNumber === "" ||
      email === ""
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

    const userData = {
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      address: address,
      phoneNumber: phoneNumber,
      email: email,
    };

    const payload = {
      id: id,
      username: username,
      password: Password,
      userData: JSON.stringify(userData),
    };
    console.log("===================", payload);

    try {
      const response = await axios.put(
        `http://localhost:8080/users/${id}`,
        payload
      );
      console.log("Food added successfully:", response.status);

      if (response.status === 200) {
        setAlertTopic("Success");
        setAlertDescription("User details updated successfully");
        setButtonCount(1);
        setShowAlert(true);
        setPositiveButton(true);
        setNegartiveButton(false);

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

  // Handle form submission (Save user data)
  const handleSave = () => {
    console.log("User data saved", userData);

    // Save the updated data back to localStorage
    // localStorage.setItem("userDetails", JSON.stringify(userData));

    // Optionally, redirect to another page after saving the data
    // navigate("/anotherPage"); // Uncomment and replace with the desired route
  };

  return (
    <div className="w-screen h-screen flex flex-col m-0 p-0 bg-white">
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
      {/* Header */}
      <div
        className="flex flex-row w-full h-[80px] shadow-md pb-6 pt-6"
        style={{ backgroundColor: "#205781" }}
      >
        <div className="flex flex-1 justify-center items-center">
          <img src={Logo} alt="Logo" className="h-[60px]" />
        </div>
      </div>

      {/* Profile Section */}
      <div className="flex justify-center h-[100px] items-center pb-6 pt-6">
        <h1 className="text-primary text-3xl font-bold text-center">
          Your Profile
        </h1>
      </div>

      {/* User Data Form */}
      <div className="flex-1 flex justify-center items-center pt-6 pb-6">
        <div className="w-full max-w-md mx-auto bg-secondary p-8 rounded-lg shadow-lg">
          <h1 className="text-black text-3xl font-bold text-center mb-6">
            Edit Your Profile
          </h1>

          {/* First Name Field */}
          <input
            type="text"
            name="firstName"
            value={firstName}
            onChange={(e) => {
              console.log(e.target.value);
              setFirstName(e.target.value);
            }}
            placeholder="First Name"
            className="w-full p-3 mb-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {/* Last Name Field */}
          <input
            type="text"
            name="lastName"
            value={lastName}
            onChange={(e) => {
              console.log(e.target.value);
              setLastName(e.target.value);
            }}
            placeholder="Last Name"
            className="w-full p-3 mb-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {/* Email Field */}
          <input
            type="email"
            name="email"
            value={email}
            onChange={(e) => {
              console.log(e.target.value);
              setEmail(e.target.value);
            }}
            placeholder="Email"
            className="w-full p-3 mb-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {/* Phone Number Field */}
          <input
            type="text"
            name="phoneNumber"
            value={phoneNumber}
            onChange={(e) => {
              console.log(e.target.value);
              setPhoneNumber(e.target.value);
            }}
            maxLength={10}
            placeholder="Phone Number"
            className="w-full p-3 mb-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {/* Address Field */}
          <input
            type="text"
            name="address"
            value={address}
            onChange={(e) => {
              console.log(e.target.value);
              setAddress(e.target.value);
            }}
            placeholder="Address"
            className="w-full p-3 mb-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {/* Save Button */}
          <button
            onClick={HandleSave}
            className="w-full py-3 mb-4 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none"
          >
            Save Changes
          </button>

          {/* Go to Login Link */}
          <p className="text-center text-sm text-gray-600">
            Want to log out?{" "}
            <Link
              to="/"
              className="text-blue-600 cursor-pointer hover:underline"
            >
              Log Out
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default UserDetailProfile;
