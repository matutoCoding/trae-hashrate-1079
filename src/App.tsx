import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from '@/components/Layout';
import Home from '@/pages/Home';
import Moistening from '@/pages/Moistening';
import Steaming from '@/pages/Steaming';
import FermentationEntry from '@/pages/FermentationEntry';
import Fermentation from '@/pages/Fermentation';
import Distillation from '@/pages/Distillation';
import LiquorCollection from '@/pages/LiquorCollection';
import Inventory from '@/pages/Inventory';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/moistening" element={<Moistening />} />
          <Route path="/steaming" element={<Steaming />} />
          <Route path="/fermentation-entry" element={<FermentationEntry />} />
          <Route path="/fermentation" element={<Fermentation />} />
          <Route path="/distillation" element={<Distillation />} />
          <Route path="/liquor-collection" element={<LiquorCollection />} />
          <Route path="/inventory" element={<Inventory />} />
        </Route>
      </Routes>
    </Router>
  );
}
