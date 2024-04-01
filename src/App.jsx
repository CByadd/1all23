import React, { useRef } from "react";
import { motion } from "framer-motion";
import { Routes, Route } from 'react-router-dom';
import Navbar from "./layouts/Navbar";
import SideNavbar from "./layouts/SideNavbar";
import Footer from "./layouts/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import SearchResults from "./pages/SearchResults";
import { useInView } from 'react-intersection-observer';

const AnimatedComponent = ({ children }) => {
  const [ref, inView] = useInView({
    triggerOnce: true, // Trigger the animation only once
    threshold: 0.2 // Change this value according to your needs
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5 }}
    >
      {children}
    </motion.div>
  );
};

const App = () => {

  return (
    <div className="app">
      <Navbar />
      <SideNavbar />

      <Routes>
        <Route path="/" element={<AnimatedComponent><Home /></AnimatedComponent>} />
        <Route path="/about" element={<AnimatedComponent><About /></AnimatedComponent>} />
        <Route path="/search" element={<AnimatedComponent><SearchResults /></AnimatedComponent>} />
      </Routes>

      <Footer />
    </div>
  );
};

export default App;
