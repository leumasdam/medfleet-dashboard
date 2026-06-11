import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider, createHashRouter } from "react-router-dom";
import "./index.css";
import { routes } from "./App.tsx";

// createHashRouter = data router (potrebný pre View Transitions) + hash routing,
// ktoré spoľahlivo funguje na GitHub Pages bez 404 pri obnovení stránky.
const router = createHashRouter(routes);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
