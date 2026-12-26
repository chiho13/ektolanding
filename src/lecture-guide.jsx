import { StrictMode } from "react"
import { createRoot, hydrateRoot } from "react-dom/client"
import { Analytics } from "@vercel/analytics/react"
import LectureGuidePage from "./LectureGuidePage.jsx"
import { lectureGuides } from "./content/lecture-guides.js"
import "./index.css"

const pathname = window.location.pathname.replace(/index\.html$/, "").replace(/\/?$/, "/")
const article = lectureGuides.find(({ href }) => href === pathname)
if (!article) throw new Error(`Unknown lecture guide for ${pathname}`)
const root = document.getElementById("root")
const app = <StrictMode><LectureGuidePage article={article} /><Analytics /></StrictMode>
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
