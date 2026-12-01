import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { Analytics } from "@vercel/analytics/react";
import LiveLinkGuidePage from "./LiveLinkGuidePage.jsx";
import "./index.css";

const root = document.getElementById("root");
const app = <StrictMode><LiveLinkGuidePage /><Analytics /></StrictMode>;
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
