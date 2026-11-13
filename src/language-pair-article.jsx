import { StrictMode } from "react";
import { hydrateRoot } from "react-dom/client";
import { Analytics } from "@vercel/analytics/react";
import LanguagePairArticlePage from "./LanguagePairArticlePage.jsx";
import { findLanguagePairArticle } from "./content/language-pair-articles.js";
import "./index.css";

// One entry serves every language-pair article: pick it from the URL and page language.
const article = findLanguagePairArticle(window.location.pathname, document.documentElement.lang);

hydrateRoot(
  document.getElementById("root"),
  <StrictMode>
    <LanguagePairArticlePage article={article} />
    <Analytics />
  </StrictMode>
);
