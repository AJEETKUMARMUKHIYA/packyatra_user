// utils/auth.js

// Check if OTP login is valid (within 30 minutes)
export const isOtpValid = () => {
  const loginTime = localStorage.getItem("otpLoginTime");
  if (!loginTime) return false;

  const parsedTime = Number(loginTime);
  if (!Number.isFinite(parsedTime) || parsedTime <= 0) return false;

  const thirtyMinutes = 30 * 60 * 1000; // 30 minutes in milliseconds
  const age = Date.now() - parsedTime;
  return age >= 0 && age < thirtyMinutes;
};

// Get current user info
export const getUserInfo = () => {
  const mobile = localStorage.getItem("mobile");
  const userID = localStorage.getItem("userID");

  if (!mobile || !isOtpValid()) {
    return null; // No valid session
  }

  return {
    mobile,
    userID: userID || mobile,
    name: localStorage.getItem("userName") || "",
    email: localStorage.getItem("userEmail") || "",
    loginType: "OTP"
  };
};

// Check whether the browser has an active customer or staff session
export const isUserLoggedIn = () => {
  if (getUserInfo()) return true;
  if (typeof sessionStorage !== "undefined" && Boolean(sessionStorage.getItem("staffToken"))) {
    return true;
  }
  return false;
};

// Clear login data
export const clearLoginData = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("mobile");
  localStorage.removeItem("userID");
  localStorage.removeItem("addressID");
  localStorage.removeItem("userName");
  localStorage.removeItem("userEmail");
  localStorage.removeItem("user");
  localStorage.removeItem("otpLoginTime");
  localStorage.removeItem("loginType");
  localStorage.removeItem("merchantTransactionId");
  localStorage.removeItem("postPaymentPayload");
  sessionStorage.removeItem("ticketAuth");
  sessionStorage.removeItem("staffToken");
  window.dispatchEvent(new Event("user-logout"));
};