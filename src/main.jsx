import { StrictMode, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import './index.css';
import { Header, Footer, ReviewBar } from './components/layout';
import Home from './pages/Home';
import Payments from './pages/Payments';
import HostFees from './pages/HostFees';
import Components from './pages/Components';
import Rationale from './pages/Rationale';

const TITLES = {
  '/': 'Meeticulous redesign: Payments + Host Fees',
  '/features/payments': 'Online payments for freelancers, coaches & consultants | Meeticulous',
  '/host-fees': 'Host Fee & Payment Schedule | Meeticulous',
  '/components': 'Component breakdown | Meeticulous redesign',
  '/rationale': 'Design rationale | Meeticulous redesign',
};

function Shell() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    document.title = TITLES[pathname] || TITLES['/'];
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);
  return (
    <>
      <ReviewBar />
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/features/payments" element={<Payments />} />
          <Route path="/host-fees" element={<HostFees />} />
          <Route path="/components" element={<Components />} />
          <Route path="/rationale" element={<Rationale />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter><Shell /></BrowserRouter>
  </StrictMode>,
);
