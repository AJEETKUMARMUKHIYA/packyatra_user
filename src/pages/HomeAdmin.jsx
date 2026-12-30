import React, { useState } from "react";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import HomeSelection from "../sections/HomeSelectionAdmin";
import { getGeoapifyAutocompleteUrl } from "../utils/urlSecurity";

const adminTheme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#1976d2",
    },
  },
});
//import FixedMovingForm from "../sections/FixedMovingForm";
//import Modal from "../pages/Model";
import "../styles/Home.css";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHome,
  faBuilding,
  faBoxOpen,
  faCheck,
  faShieldAlt,
  faTruck,
  faHandshake,
  faUsers,
  faChevronDown,
  faCar,
} from "@fortawesome/free-solid-svg-icons";
import { usePageSeo } from "../utils/seo";
import "../styles/app-styles.css";

const HomeAdmin = ({ onLoginStatusChange }) => {
  usePageSeo({
    title: "Admin Dispatch & Ticket Booking | PackYatra",
    description: "Internal PackYatra dispatch and booking management console.",
    canonicalPath: "/ticket-booking",
    noIndex: true,
  }, []);

  const [fromAddress, setFromAddress] = useState("");
  const [toAddress, setToAddress] = useState("");
  const [shiftingDate, setShiftingDate] = useState("");
  const [activeTab, setActiveTab] = useState("within");
  const [selectedCity, setSelectedCity] = useState("");
  const [error, setError] = useState("");
  const [shiftFromSuggestion, setShiftFromSuggestion] = useState([]);
  const [shiftingToSuggestion, setShiftingToSuggestion] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  // Coordinates for distance calculation
  const [fromCoords, setFromCoords] = useState(null); // {lat, lon}
  const [toCoords, setToCoords] = useState(null); // {lat, lon}
  const [distance, setDistance] = useState(0); // km

  // Fetch suggestions from Geoapify
  const fetchAddressSuggestions = async (query, setSuggestions, city = "") => {
    if (query.length < 3) return;

    const searchQuery = city ? `${query}, ${city}` : query;

    const url = getGeoapifyAutocompleteUrl(searchQuery, 5);
    if (!url) {
      setSuggestions([]);
      return;
    }

    try {
      const res = await fetch(url);
      const data = await res.json();
      setSuggestions(data.features || []);
    } catch (err) {
      console.error("Error fetching addresses:", err);
    }
  };
  // Haversine formula to calculate distance in km
  const calculateDistance = (coord1, coord2) => {
    if (!coord1 || !coord2) return 0;

    const toRad = (value) => (value * Math.PI) / 180;
    const R = 6371; // Radius of Earth in km

    const dLat = toRad(coord2.lat - coord1.lat);
    const dLon = toRad(coord2.lon - coord1.lon);

    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(toRad(coord1.lat)) *
      Math.cos(toRad(coord2.lat)) *
      Math.sin(dLon / 2) ** 2;

    const c =
      2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return R * c;
  };

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const handleCheckPricesAdmin = () => {
    if (!fromAddress || !toAddress) {
      setError("Please fill both From address and To address.");
      return;
    }
    setError("");

    // Calculate distance
    const dist = calculateDistance(fromCoords, toCoords);
    setDistance(dist.toFixed(2)); // store km

    openModal();
  };
 const [activeFaq, setActiveFaq] = useState(null);

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };
  return (
    <ThemeProvider theme={adminTheme}>
      <div className="home">
      <div className="home-content">
        <HomeSelection />
      </div>
    </div>
    </ThemeProvider>
  );
};
const ServiceCard = ({ icon, title, desc, features }) => (
  <div className="service-card">
    <div className="service-icon">
      <FontAwesomeIcon icon={icon} />
    </div>
    <h3>{title}</h3>
    <p>{desc}</p>
    <ul>
      {features.map((f, i) => (
        <li key={i}>
          <FontAwesomeIcon icon={faCheck} /> {f}
        </li>
      ))}
    </ul>
  </div>
);

const Feature = ({ icon, title, desc }) => (
  <div className="feature-card">
    <FontAwesomeIcon icon={icon} />
    <h3>{title}</h3>
    <p>{desc}</p>
  </div>
);

const Stat = ({ number, text }) => (
  <div className="stat-item">
    <div className="stat-number">{number}</div>
    <div className="stat-text">{text}</div>
  </div>
);
export default HomeAdmin;
