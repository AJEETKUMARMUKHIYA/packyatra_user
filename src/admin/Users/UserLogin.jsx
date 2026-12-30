import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axiosClient from "../../AxiosClient";
import "../../styles/UserLogin.css";

const UserLogin = ({ onLoginStatusChange }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { distance, activeTab, shiftingDate, fromAddress, toAddress, selectedCity } = location.state || {};

  const [mobileNumber, setMobileNumber] = useState("");
  const [loading, setLoading] = useState(false);

  const handleContinue = async () => {
    if (!/^\d{10}$/.test(mobileNumber)) {
      alert("Enter a valid 10-digit mobile number");
      return;
    }

    setLoading(true);
    try {
      // Step 1: Check if user exists
      const checkResponse = await axiosClient.get(`/User/CheckUser/${mobileNumber}`);
      let userData;

      if (checkResponse.status === 200) {
        const existingName = String(checkResponse.data.name || "").trim();
        const existingEmail = String(checkResponse.data.email || "").trim();
        userData = {
          userID: checkResponse.data.userID,
          name: existingName && existingName.toLowerCase() !== "user" ? existingName : "",
          email: existingEmail && !existingEmail.toLowerCase().endsWith("@user.com") && existingEmail.toLowerCase() !== "default@example.com" ? existingEmail : "",
        };
      } else {
        // Step 2: Create new user
        const randomSecret =
          typeof crypto !== "undefined" && crypto.getRandomValues
            ? Array.from(crypto.getRandomValues(new Uint8Array(18)), (b) => b.toString(16).padStart(2, "0")).join("")
            : "";
        const createResponse = await axiosClient.post("/User/CreateUser", {
          name: "User",
          phoneNumber: mobileNumber,
          email: "default@example.com",
          password: randomSecret,
          Address: { fromAddress, toAddress },
        });
        userData = { userID: createResponse.data.userID, name: "", email: "" };
      }

      // Store in localStorage
      localStorage.setItem("userID", userData.userID);
      localStorage.setItem("mobile", mobileNumber);
      if (userData.name) {
        localStorage.setItem("userName", userData.name);
      } else {
        localStorage.removeItem("userName");
      }
      if (userData.email) {
        localStorage.setItem("userEmail", userData.email);
      } else {
        localStorage.removeItem("userEmail");
      }
      localStorage.setItem("loginType", "user");
      localStorage.setItem("otpLoginTime", String(Date.now()));

      onLoginStatusChange?.(true);

      // Redirect to booking page
      navigate("/booking", { state: { distance, activeTab, shiftingDate, fromAddress, toAddress, selectedCity } });
    } catch (err) {
      console.error(err);
      alert("Error during login");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <h2>User Login</h2>
      <p>Enter your mobile number to continue</p>
      <input
        type="tel"
        placeholder="Enter Mobile Number"
        value={mobileNumber}
        onChange={(e) => /^\d{0,10}$/.test(e.target.value) && setMobileNumber(e.target.value)}
      />
      <button onClick={handleContinue} disabled={loading}>
        {loading ? "Processing..." : "Continue"}
      </button>
    </div>
  );
};

export default UserLogin;
