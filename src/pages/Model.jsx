import React, { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import OtpLogin from "../components/OtpLogin.jsx";
import { isOtpValid } from "../utils/auth";
import { applyPageSeo } from "../utils/seo";

const Modal = ({ isOpen, closeModal, distance, activeTab, shiftingDate, fromAddress, toAddress, selectedCity }) => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (location.pathname === "/price-summary") {
      applyPageSeo({
        title: "Price Summary | PackYatra",
        description: "Review your PackYatra shifting estimate and proceed with booking.",
        canonicalPath: "/price-summary",
        noIndex: true,
      });
    }
  }, [location.pathname]);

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
    <OtpLogin
      onSuccess={continueBooking}
      onClose={closeModal}
      userData={{
        address: { fromAddress, toAddress }
      }}
    />
  );
};

export default Modal;