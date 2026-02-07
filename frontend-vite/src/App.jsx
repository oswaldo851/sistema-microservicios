import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Citas from "./pages/hers/Citas";
import Create from "./pages/herbos/Create";
import Index from "./pages/herbos/Index";
import HerboDetail from "./pages/herbos/Show";
import HueDetail from "./pages/hues/Show";
import Bones from "./pages/bones/Create";
import Hues from "./pages/hues/Create";
import Huesis from "./pages/hues/Index";

function App() {
  return (
    <Routes>
      {/* Vista principal */}
      <Route path="/" element={<Home />} />

      <Route path="/citas" element={<Citas />} /> 
      <Route path="/herbolarias" element={<Create />} /> 
      <Route path="/plantas" element={<Index />} /> 
      <Route path="/herbos/:id" element={<HerboDetail />} /> 

      <Route path="/bones-create" element={<Bones />} /> 
      <Route path="/hueseros-create" element={<Hues />} /> 
      <Route path="/hues/:id" element={<HueDetail />} /> 
      <Route path="/hueseros" element={<Huesis />} />

      {/* Futuras vistas */}
      {/* <Route path="/login" element={<Login />} /> */}
      {/* <Route path="/dashboard" element={<Dashboard />} /> */}
    </Routes>
  );
}

export default App;

