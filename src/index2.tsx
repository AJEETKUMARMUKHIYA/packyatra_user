import React from "react";
import ReactDOM from "react-dom";
import { LoadScript } from "@react-google-maps/api";
import "./index.css";
import App from "./App2";  // Changed from "./App" to "./App2"
import reportWebVitals from "./reportWebVitals";
const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || "";
ReactDOM.render(
  <LoadScript googleMapsApiKey={apiKey} libraries={["places"]}>
    <App />
  </LoadScript>,
  document.getElementById("root") as HTMLElement
);
reportWebVitals();