import React, { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'
import Home from './Home.jsx'
import PlasticCrisis from './PlasticCrisis.jsx'
import OurSolution from './OurSolution.jsx'
import ReBins from './ReBins.jsx'
import ReBinDetail from './ReBinDetail.jsx'
import ImpactDashboard from './ImpactDashboard.jsx'
import ReStore from './ReStore.jsx'
import PublicStore from './PublicStore.jsx'
import ProductDetail from './ProductDetail.jsx'
import InstitutionLogin from './InstitutionLogin.jsx'
import SchoolDashboard from './SchoolDashboard.jsx'
import CorporateDashboard from './CorporateDashboard.jsx'
import Consultation from './Consultation.jsx'
import ConsultationSuccess from './ConsultationSuccess.jsx'
import RePartners from './RePartners.jsx'
import Contact from './Contact.jsx'
import NotFound from './NotFound.jsx'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'auto' }) }, [pathname])
  return null
}

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/plastic-crisis" element={<PlasticCrisis />} />
          <Route path="/our-solution" element={<OurSolution />} />
          <Route path="/rebins" element={<ReBins />} />
          <Route path="/rebins/:locationId" element={<ReBinDetail />} />
          <Route path="/impact" element={<ImpactDashboard />} />
          <Route path="/restore" element={<ReStore />} />
          <Route path="/restore/public" element={<PublicStore />} />
          <Route path="/restore/login" element={<InstitutionLogin />} />
          <Route path="/restore/school" element={<SchoolDashboard />} />
          <Route path="/restore/corporate" element={<CorporateDashboard />} />
          <Route path="/restore/:catalog/:productId" element={<ProductDetail />} />
          <Route path="/consultation" element={<Consultation />} />
          <Route path="/consultation/success" element={<ConsultationSuccess />} />
          <Route path="/repartners" element={<RePartners />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
