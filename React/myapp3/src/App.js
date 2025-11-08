// src/App.js
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Courses from './components/Courses';
import Footer from './components/Footer';
//import CustomDialog from './components/CustomDialog';
function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <About />
      <Courses />
    
      <Footer />
     
    </div>
  );
}

export default App;
