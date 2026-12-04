
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import MainLayout from './layouts/MainLayout';
import ScrollToTop from './components/ScrollToTop/ScrollToTop';


import Home from './pages/Home/Home';
import Menu from './pages/Menu/Menu';
import OurCoffee from './pages/OurCoffee/OurCoffee';
import OurStory from './pages/OurStory/OurStory';
import Offers from './pages/Offers/Offers';
import Contact from './pages/Contact/Contact';
import Locations from './pages/Locations/Locations';

import './styles/global.css';

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ScrollToTop />

      <Routes>
        <Route element={<MainLayout />}>

          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/our-coffee" element={<OurCoffee />} />
          <Route path="/our-story" element={<OurStory />} />
          <Route path="/offers" element={<Offers />} />
          <Route path="/contact" element={<Contact />} />

          <Route path="/locations" element={<Locations />} />

          <Route
            path="*"
            element={<h1 className="container section-title">404 — Page Not Found</h1>}
          />

        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
