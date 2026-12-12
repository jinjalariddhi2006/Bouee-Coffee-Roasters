import React from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ScrollProgress, ScrollToTop } from './components/ScrollProgress';
import { SmoothScroll } from './components/SmoothScroll';
import { ImageReveal } from './components/ImageReveal';
import { LoadingCurtain } from './components/LoadingCurtain';
import { CoffeeCursor } from './components/CoffeeCursor';
import Home from './pages/Home';
import Menu from './pages/Menu';
import Story from './pages/Story';
import Gallery from './pages/Gallery';
import Visit from './pages/Visit';

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/story" element={<Story />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/visit" element={<Visit />} />
        <Route path="/contact" element={<Visit />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <LoadingCurtain />
        <CoffeeCursor />
        <SmoothScroll />
        <ImageReveal />
        <ScrollToTop />
        <ScrollProgress />
        <div className="flex min-h-screen flex-col bg-[#F7F1E7] text-[#38251E]">
          <Navbar />
          <div className="flex-1">
            <AnimatedRoutes />
          </div>
          <Footer />
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}
