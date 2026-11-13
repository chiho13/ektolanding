import { StrictMode } from "react";
import { hydrateRoot } from "react-dom/client";
import { Analytics } from "@vercel/analytics/react";
import "./index.css";
import { viBlogPages } from "./blog-pages-vi.js";

// One entry serves every Vietnamese blog page: pick the component from the URL.
const slug = window.location.pathname.split("/").filter(Boolean)[2] ?? "";
const Page = viBlogPages[slug === "index.html" ? "" : slug] ?? viBlogPages[""];

hydrateRoot(
  document.getElementById("root"),
  <StrictMode>
    <Page />
    <Analytics />
  </StrictMode>
);
