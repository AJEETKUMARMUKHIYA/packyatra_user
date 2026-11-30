import React from "react";
import ReactDOM from "react-dom";
import { LoadScript } from "@react-google-maps/api";
import App from "./App";

const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || "";

ReactDOM.render(
  <LoadScript googleMapsApiKey={apiKey} libraries={["places"]}>
    <App />
  </LoadScript>,
  document.getElementById("root")
);
