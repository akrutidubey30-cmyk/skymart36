import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./Profile.css";

function Profile() {

  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });

  useEffect(() => {

    const saved =
      JSON.parse(localStorage.getItem("profile"));

    if(saved){
      setProfile(saved);
    }

  }, []);

  const handleChange = (e) => {

    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });

  };

  const saveProfile = () => {

    localStorage.setItem(
      "profile",
      JSON.stringify(profile)
    );

    alert("Profile Updated Successfully!");

  };

  const logout = () => {

    localStorage.removeItem("profile");

    alert("Logged Out Successfully");

  };

  return (
    <>

      <Navbar />

      <div className="profile-page">

        <div className="profile-card">

          <img
            src="https://i.pravatar.cc/200"
            alt="Profile"
          />

          <h2>My Profile</h2>

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={profile.name}
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={profile.email}
            onChange={handleChange}
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={profile.phone}
            onChange={handleChange}
          />

          <textarea
            name="address"
            placeholder="Address"
            value={profile.address}
            onChange={handleChange}
          />

          <button
            className="save-btn"
            onClick={saveProfile}
          >
            Save Profile
          </button>

          <button
            className="logout-btn"
            onClick={logout}
          >
            Logout
          </button>

        </div>

      </div>

      <Footer />

    </>
  );
}

export default Profile;