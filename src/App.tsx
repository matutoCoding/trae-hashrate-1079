import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from '@/components/Layout';
import Home from '@/pages/Home';
import Moistening from '@/pages/Moistening';
import Steaming from '@/pages/Steaming';
import FermentationEntry from '@/pages/FermentationEntry';
import CellarFermentation from '@/pages/CellarFermentation';
import Distillation from '@/pages/Distillation';
import QualitySelection from '@/pages/QualitySelection';
import StockIn from '@/pages/StockIn';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/moisten-grain" element={<Moistening />} />
          <Route path="/steaming" element={<Steaming />} />
          <Route path="/fermentation-prep" element={<FermentationEntry />} />
          <Route path="/cellar-fermentation" element={<CellarFermentation />} />
          <Route path="/distillation" element={<Distillation />} />
          <Route path="/quality-selection" element={<QualitySelection />} />
          <Route path="/stock-in" element={<StockIn />} />
        </Route>
      </Routes>
    </Router>
  );
}
