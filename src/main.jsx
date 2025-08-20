import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles.css";

const root = document.getElementById("root");
if (!root) {
  throw new Error('No root element found. Ensure client/index.html includes <div id="root"></div>');
}
createRoot(root).render(<App />);
