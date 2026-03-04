import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'motion/react';
import Header from './components/Header';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import BookingFlow from './components/BookingFlow';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Prices from './pages/Prices';
import Services from './pages/Services';
import Contact from './pages/Contact';
import Commercial from './pages/Commercial';

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingPostcode, setBookingPostcode] = useState('');

  const openBooking = (postcode = '') => {
    setBookingPostcode(postcode);
    setIsBookingOpen(true);
  };

  return (
    <Router>
      <div className="min-h-screen bg-slate-50 font-sans selection:bg-blue-200 selection:text-blue-900 flex flex-col">
        <Header onBook={() => openBooking()} />

        <main className="flex-grow pt-24 md:pt-32">
          <Routes>
            <Route path="/" element={<Home openBooking={openBooking} />} />
            <Route path="/about" element={<About />} />
            <Route path="/prices" element={<Prices openBooking={openBooking} />} />
            <Route path="/services" element={<Services openBooking={openBooking} />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/commercial" element={<Commercial openBooking={openBooking} />} />
          </Routes>
        </main>

        <Footer />
        <FloatingWhatsApp />

        <AnimatePresence>
          {isBookingOpen && (
            <BookingFlow
              isOpen={isBookingOpen}
              onClose={() => setIsBookingOpen(false)}
              initialPostcode={bookingPostcode}
            />
          )}
        </AnimatePresence>
      </div>
    </Router>
  );
}
