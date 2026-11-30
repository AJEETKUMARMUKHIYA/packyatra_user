import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import OtpLoginAdmin from "../components/OtpLoginAdmin.jsx";
import { isOtpValid } from "../utils/auth.js";

const ModalAdmin = ({ isOpen, closeModal, distance, activeTab, shiftingDate, fromAddress, toAddress, selectedCity }) => {
  const navigate = useNavigate();

  const continueBooking = () => {
    closeModal();
    const storedShiftingType = localStorage.getItem("shiftingType") || activeTab;
    const isSameApartment = activeTab === "same_apartment" || storedShiftingType === "same_apartment";
    const pickupFlat = isSameApartment ? (localStorage.getItem("pickupFlat") || "") : "";
    const dropFlat = isSameApartment ? (localStorage.getItem("dropFlat") || "") : "";
    if (distance) localStorage.setItem("distance", String(distance));
    if (activeTab) localStorage.setItem("activeTab", String(activeTab));
    navigate("/booking", {
      state: {
        distance,
        activeTab,
        shiftingDate,
        fromAddress,
        toAddress,
        selectedCity,
        shiftingType: isSameApartment ? "same_apartment" : activeTab,
        pickupFlat,
        dropFlat
      }
    });
  };

  useEffect(() => {
    if (isOpen && isOtpValid()) {
      continueBooking();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  // Already logged in (within 30 minutes)
  if (isOtpValid()) {
    return null;
  }

  return (
    <OtpLoginAdmin
      onSuccess={continueBooking}
      onClose={closeModal}
      userData={{
        address: { fromAddress, toAddress }
      }}
    />
  );
};

export default ModalAdmin;