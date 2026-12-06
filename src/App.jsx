import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import ScrollManager from './components/ScrollManager.jsx';
import Home from './pages/Home.jsx';
import Process from './pages/Process.jsx';
import Bikes from './pages/Bikes.jsx';
import Bike from './pages/Bike.jsx';
import Geometry from './pages/Geometry.jsx';
import Workshop from './pages/Workshop.jsx';
import Enquire from './pages/Enquire.jsx';
import Thanks from './pages/Thanks.jsx';
import NotFound from './pages/NotFound.jsx';
import BoxesLab from './BoxesLab.jsx';
import ThrashLab from './lab/ThrashLab.jsx';
import { DevOverlay } from './motion/index.js';

export default function App() {
  return (
    <>
      <ScrollManager />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/proceso" element={<Process />} />
          <Route path="/bicis" element={<Bikes />} />
          <Route path="/bicis/:slug" element={<Bike />} />
          <Route path="/geometria" element={<Geometry />} />
          <Route path="/taller" element={<Workshop />} />
          <Route path="/contacto" element={<Enquire />} />
          <Route path="/contacto/gracias" element={<Thanks />} />
          {/* Experimentos de la fase 0 */}
          <Route path="/lab" element={<BoxesLab />} />
          <Route path="/lab/thrash" element={<ThrashLab />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
      <DevOverlay />
    </>
  );
}
