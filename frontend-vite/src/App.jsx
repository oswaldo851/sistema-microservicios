import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Citas from "./pages/hers/Citas";
import Create from "./pages/herbos/Create";
import Index from "./pages/herbos/Index";
import HerboDetail from "./pages/herbos/Show";
import Herbosfront from "./pages/front/herbos/Index";
import Herboshow from "./pages/front/herbos/Show";
import Herbosedit from "./pages/hers/Edit";
import HersPend from "./pages/hers/Pending";
import HueDetail from "./pages/hues/Show";
import Bones from "./pages/bones/Create";
import BonesPend from "./pages/bones/Pending";
import Hues from "./pages/hues/Create";
import Huesis from "./pages/hues/Index";
import Huesfront from "./pages/front/hues/Index";
import Hueshow from "./pages/front/hues/Show";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import Dashboard from "./pages/admin/Dashboard";
import MainLayout from "./layouts/MainLayout";
import MainLayoutDetails from "./layouts/MainLayoutDetails";

function App() {
  return (
    <Routes>
      {/* Vista principal */}
      <Route path="/" element={<Home />} />

      <Route path="/citas" element={<Citas />} /> 
      <Route path="/herbolarias" element={<Create />} /> 
      <Route path="/plantas" element={<Index />} /> 
      <Route path="/herbos/:id" element={<HerboDetail />} /> 
      <Route path="/pendingher" element={<HersPend />} />
      <Route path="/herbolas/:id" element={<Herboshow />} />
      <Route path="/herbo-edit" element={<Herbosedit />} />

      <Route path="/bones-create" element={<Bones />} /> 
      <Route path="/pending" element={<BonesPend />} />
      <Route path="/hueseros-create" element={<Hues />} /> 
      <Route path="/hues/:id" element={<HueDetail />} /> 
      <Route path="/hueseros" element={<Huesis />} />
      

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<Dashboard />} />

      <Route element={<MainLayout />}>
      <Route path="/herbolarios-front" element={<Herbosfront />} />
      <Route path="/hueseros-front" element={<Huesfront />} />
      </Route>

      <Route element={<MainLayoutDetails />}>
      <Route path="/hueser/:id" element={<Hueshow />} />
      </Route>

      {/* Futuras vistas */}
      {/* <Route path="/login" element={<Login />} /> */}
      {/* <Route path="/dashboard" element={<Dashboard />} /> */}
    </Routes>
  );
}

export default App;

