import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import AshwikaHubPage from './pages/AshwikaHubPage';
import ZenEntertainmentPage from './pages/ZenEntertainmentPage';
import DivisionComingSoonPage from './pages/DivisionComingSoonPage';
import { isValidTenant, type TenantId } from './data/tenants';
import { getAppBasePath } from './utils/assets';

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

function renderTenant(tenant: TenantId) {
  switch (tenant) {
    case 'hub':
      return <AshwikaHubPage />;
    case 'zen':
      return <ZenEntertainmentPage />;
    case 'event':
    case 'ad':
    case 'promotion':
    case 'services':
      return <DivisionComingSoonPage tenantId={tenant} />;
  }
}

function SiteParamRoute() {
  const { tenant } = useParams<{ tenant: string }>();
  if (isValidTenant(tenant)) {
    return renderTenant(tenant);
  }
  return <Navigate to="/" replace />;
}

export default function App() {
  const basename = getAppBasePath();

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter basename={basename}>
        <ScrollManager />
        <Routes>
          <Route path="/" element={<AshwikaHubPage />} />
          <Route path="/zen" element={<ZenEntertainmentPage />} />
          <Route path="/event" element={<DivisionComingSoonPage tenantId="event" />} />
          <Route path="/ad" element={<DivisionComingSoonPage tenantId="ad" />} />
          <Route path="/promotion" element={<DivisionComingSoonPage tenantId="promotion" />} />
          <Route path="/services" element={<DivisionComingSoonPage tenantId="services" />} />
          <Route path="/sites/:tenant" element={<SiteParamRoute />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  );
}
