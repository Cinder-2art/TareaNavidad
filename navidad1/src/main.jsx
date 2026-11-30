import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

import Principal from "./Principal";
import Inicio from "./Inicio";
import Carrusel from "./Carrusel";
import Galeria from "./Galeria";
import Deseos from "./Deseos";
import Tradiciones from "./Tradiciones";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Principal />}>
          <Route index element={<Inicio />} />
          <Route path="carrusel" element={<Carrusel />} />
          <Route path="galeria" element={<Galeria />} />
          <Route path="deseos" element={<Deseos />} />
          <Route path="tradiciones" element={<Tradiciones />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
);