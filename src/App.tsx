import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import HomePage from "../pages/HomePage";
import ProductsPage from "../pages/ProductsPage";
import ContactPage from "../pages/ContactPage";
import ChatPage from "../pages/ChatPage";
import MapPage from "../pages/MapPage";

export default function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/chat" element={<ChatPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/map" element={<MapPage />} />
      </Routes>
    </>
  );
}