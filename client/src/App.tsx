import { useEffect } from 'react';
import useReveal from './hooks/useReveal';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Consultation from './components/Consultation';
import JoinTheCult from './components/JoinTheCult';
import Footer from './components/Footer';
import ConsultationModal from './components/ConsultationModal';
import WaitlistModal from './components/WaitlistModal';
import PerformanceInfo from './pages/PerformanceInfo';
import SuspensionInfo from './pages/SuspensionInfo';
import WheelsInfo from './pages/WheelsInfo';
import ExhaustInfo from './pages/ExhaustInfo';
import AestheticsInfo from './pages/AestheticsInfo';
import BrakingInfo from './pages/BrakingInfo';
import PrivacyPolicy from './pages/PrivacyPolicy';
import EventsShowcase from './components/EventsShowcase';
import Events from './pages/Events';
import EventDetail from './pages/EventDetail';
import MyTickets from './pages/MyTickets';

function LandingPage() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <EventsShowcase />
      <Consultation />
      <JoinTheCult />
    </>
  );
}

function App() {
  useReveal();
  // Global modal opener hack to match legacy behavior
  useEffect(() => {
    (window as any).openConsultationModal = () => {
      const event = new CustomEvent('open-consultation');
      window.dispatchEvent(event);
    };
    (window as any).openWaitlistModal = () => {
      const event = new CustomEvent('open-waitlist');
      window.dispatchEvent(event);
    };
  }, []);

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary font-primary">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/performance-tuning" element={<PerformanceInfo />} />
          <Route path="/suspension-handling" element={<SuspensionInfo />} />
          <Route path="/wheels-tires" element={<WheelsInfo />} />
          <Route path="/exhaust-systems" element={<ExhaustInfo />} />
          <Route path="/aesthetics-aero" element={<AestheticsInfo />} />
          <Route path="/braking-systems" element={<BrakingInfo />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/events" element={<Events />} />
          <Route path="/events/my-tickets" element={<MyTickets />} />
          <Route path="/events/:slug" element={<EventDetail />} />
        </Routes>
      </main>
      <Footer />
      <ConsultationModal />
      <WaitlistModal />
    </div>
  );
}

export default App;
