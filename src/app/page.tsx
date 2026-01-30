'use client';

import { NeonGridShowcase } from "@/components/NeonGridShowcase";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function Home() {
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    // Listen for theme toggle events from the component
    const handleToggleTheme = () => {
      setDarkMode(prevMode => !prevMode);
    };
    
    window.addEventListener('toggleTheme', handleToggleTheme);
    
    return () => {
      window.removeEventListener('toggleTheme', handleToggleTheme);
    };
  }, []);

  return (
    <div 
      className={`min-h-screen ${darkMode ? 'bg-black' : 'bg-gray-50'}`}
      style={{ 
        transition: "background-color 0.5s ease"
      }}
    >
      <NeonGridShowcase darkMode={darkMode} />
    </div>
  );
}
