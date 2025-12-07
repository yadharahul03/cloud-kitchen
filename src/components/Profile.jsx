import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { user } = useAuth();

  // Load saved profile or fallback to empty fields
  const [profile, setProfile] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
  });

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("ck_profile"));
    if (saved) setProfile(saved);
  }, []);

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const saveProfile = () => {
    if (!profile.name.trim()) return alert("Name is required");
    if (!profile.phone.trim()) return alert("Phone number is required");
    if (!profile.address.trim()) return alert("Address is required");
    if (!profile.city.trim()) return alert("City is required");
    if (!profile.pincode.trim()) return alert("Pincode is required");

    localStorage.setItem("ck_profile", JSON.stringify(profile));
    alert("Profile updated successfully!");
  };

  return (
    <div>
      <h2>Your Profile</h2>

      <div className="card">
        <p>
          <strong>Login Email:</strong> {user?.email}
        </p>

        <h3>Personal Details</h3>

        <input
          className="input"
          name="name"
          placeholder="Full Name"
          value={profile.name}
          onChange={handleChange}
        />

        <input
          className="input"
          name="phone"
          placeholder="Phone Number"
          value={profile.phone}
          onChange={handleChange}
        />

        <h3>Address</h3>

        <input
          className="input"
          name="address"
          placeholder="Full Address"
          value={profile.address}
          onChange={handleChange}
        />

        <input
          className="input"
          name="city"
          placeholder="City"
          value={profile.city}
          onChange={handleChange}
        />

        <input
          className="input"
          name="pincode"
          placeholder="Pincode"
          value={profile.pincode}
          onChange={handleChange}
        />

        <button className="btn" onClick={saveProfile}>
          Save Profile
        </button>
      </div>
    </div>
  );
}
