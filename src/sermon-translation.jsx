import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { Analytics } from "@vercel/analytics/react";
import SermonTranslationPage from "./SermonTranslationPage.jsx";
import { sermonArticles } from "./content/sermon-translation.js";
import "./index.css";

const pathname = window.location.pathname.replace(/index\.html$/, "").replace(/\/?$/, "/");
const article = sermonArticles.find(({ href }) => href === pathname);
if (!article) throw new Error(`Unknown sermon article: ${pathname}`);
const root = document.getElementById("root");
const app = <StrictMode><SermonTranslationPage article={article} /><Analytics /></StrictMode>;
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
