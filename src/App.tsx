import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Gallery from "./pages/Gallery";
import { ArtClasses, FabricArt, MehendiWedding } from "./pages/Services";
import About from "./pages/About";
import Contact from "./pages/Contact";
export default function App() {
  return (<Routes><Route element={<Layout />}>
    <Route index element={<Home />} /><Route path="gallery" element={<Gallery />} />
    <Route path="art-classes" element={<ArtClasses />} /><Route path="fabric-art" element={<FabricArt />} /><Route path="fabric-punjabi-art" element={<Navigate to="/fabric-art" replace />} />
    <Route path="mehendi-wedding-art" element={<MehendiWedding />} /><Route path="about" element={<About />} />
    <Route path="contact" element={<Contact />} /><Route path="*" element={<Home />} />
  </Route></Routes>);
}
