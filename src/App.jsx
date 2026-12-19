import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout.jsx';
import HomePage from './pages/HomePage.jsx';
import ServicesIndexPage from './pages/ServicesIndexPage.jsx';
import ServicePage from './pages/ServicePage.jsx';
import HaircutsIndexPage from './pages/HaircutsIndexPage.jsx';
import HaircutPage from './pages/HaircutPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

// Не забудьте: нова сторінка → додати її в getPrerenderRoutes() (src/seo/meta.js)
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="posluhy" element={<ServicesIndexPage />} />
        <Route path="posluhy/:slug" element={<ServicePage />} />
        <Route path="stryzhky" element={<HaircutsIndexPage />} />
        <Route path="stryzhky/:slug" element={<HaircutPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
