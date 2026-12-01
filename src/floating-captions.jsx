import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { Analytics } from "@vercel/analytics/react";
import FloatingCaptionsPage from "./FloatingCaptionsPage.jsx";
import { floatingCaptionsArticles } from "./content/floating-captions.js";
import "./index.css";

const pathname = window.location.pathname.replace(/index\.html$/, "").replace(/\/?$/, "/");
const article = floatingCaptionsArticles.find(({ href }) => href === pathname);
if (!article) throw new Error(`Unknown floating captions article: ${pathname}`);
const root = document.getElementById("root");
const app = <StrictMode><FloatingCaptionsPage article={article} /><Analytics /></StrictMode>;
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
