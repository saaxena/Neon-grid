'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import NeonGrid from './NeonGrid';

export const NeonGridShowcase = ({ darkMode = true }: { darkMode?: boolean }) => {
  // Tab state
  const [activeTab, setActiveTab] = useState<'preview' | 'code'>('preview');
  const [activeInstallTab, setActiveInstallTab] = useState<'cli' | 'manual'>('cli');
  
  // Expandable state
  const [isSourceExpanded, setIsSourceExpanded] = useState(false);
  
  // Copy state
  const [copiedState, setCopiedState] = useState<{
    code: boolean;
    cli: boolean;
    manual: boolean;
    source: boolean;
  }>({
    code: false,
    cli: false,
    manual: false,
    source: false,
  });
  
  // Section refs for animations
  const titleRef = useRef(null);
  const previewRef = useRef(null);
  const installRef = useRef(null);
  const sourceRef = useRef(null);
  const propsRef = useRef(null);
  
  // Check if sections are in view
  const titleInView = useInView(titleRef, { once: true, amount: 0.5 });
  const previewInView = useInView(previewRef, { once: true, amount: 0.3 });
  const installInView = useInView(installRef, { once: true, amount: 0.3 });
  const sourceInView = useInView(sourceRef, { once: true, amount: 0.3 });
  const propsInView = useInView(propsRef, { once: true, amount: 0.1 });
  
  // Configuration state
  const [config, setConfig] = useState({
    rows: 20,
    columns: 20,
    cellSize: 40,
    gridColor: 'rgba(200, 200, 200, 0.1)',
    neonColor: '#00ffff',
    neonDuration: 3,
    backgroundColor: 'white',
  });

  // Handle config changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type } = e.target;
    setConfig({
      ...config,
      [name]: type === 'number' ? Number(value) : value,
    });
  };

  // Handle copy function
  const handleCopy = (text: string, type: 'code' | 'cli' | 'manual' | 'source') => {
    navigator.clipboard.writeText(text);
    setCopiedState((prev) => ({ ...prev, [type]: true }));
    setTimeout(() => {
      setCopiedState((prev) => ({ ...prev, [type]: false }));
    }, 2000);
  };

  // Generate code snippet based on current config
  const codeSnippet = `import { NeonGrid } from './NeonGrid';

// Basic usage with default settings
export const BasicExample = () => (
  <NeonGrid />
);

// Custom configuration
export const CustomExample = () => (
  <NeonGrid 
    rows={${config.rows}}
    columns={${config.columns}}
    cellSize={${config.cellSize}}
    gridColor="${config.gridColor}"
    neonColor="${config.neonColor}"
    neonDuration={${config.neonDuration}}
    backgroundColor="${config.backgroundColor}"
    glowIntensity={1.5}
    enableParticles={true}
    enablePulse={true}
  />
);

// Hero section example
export const HeroSection = () => (
  <div className="relative h-screen w-full">
    <NeonGrid 
      className="absolute inset-0"
      backgroundColor="black"
      neonColor="#4f46e5"
      gridColor="rgba(200, 200, 200, 0.07)"
      glowIntensity={1.5}
      enableParticles={true} 
      enablePulse={true}
    />
    
    <div className="relative z-10 container mx-auto px-4 h-full flex flex-col justify-center items-center text-center">
      <h1 className="text-6xl font-bold text-white mb-6">
        Your Amazing Title
      </h1>
      <p className="text-xl text-gray-300 max-w-2xl mb-8">
        A beautiful description that showcases your product or service with the neon grid background.
      </p>
      <button className="px-8 py-3 bg-indigo-600 text-white rounded-lg shadow-lg hover:bg-indigo-700">
        Get Started
      </button>
    </div>
  </div>
);`;

  // CLI installation code
  const cliInstallCode = `npm i neon-grid framer-motion`;

  // Manual installation code
  const manualInstallCode = `import { NeonGrid } from './path/to/NeonGrid';

export default function MyComponent() {
  return <NeonGrid />;
}`;

  // Component source code
  const sourceCode = `'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface NeonGridProps {
  rows?: number;
  columns?: number;
  cellSize?: number;
  gridColor?: string;
  neonColor?: string;
  neonDuration?: number;
  backgroundColor?: string;
  className?: string;
  glowIntensity?: number;
  enableParticles?: boolean;
  enablePulse?: boolean;
}

export const NeonGrid = ({
  rows = 20,
  columns = 20,
  cellSize = 40,
  gridColor = 'rgba(200, 200, 200, 0.1)',
  neonColor = '#00ffff',
  neonDuration = 3,
  backgroundColor = 'white',
  className = '',
  glowIntensity = 1,
  enableParticles = false,
  enablePulse = false,
}: NeonGridProps) => {
  const [activeLine, setActiveLine] = useState<{ type: 'row' | 'column'; index: number } | null>(null);
  const [particles, setParticles] = useState<Array<{ x: number, y: number, size: number, opacity: number }>>([]);

  // Calculate container size
  const width = columns * cellSize;
  const height = rows * cellSize;

  // Function to get random line
  const getRandomLine = () => {
    const type = Math.random() > 0.5 ? 'row' : 'column' as const;
    const index = Math.floor(Math.random() * (type === 'row' ? rows : columns));
    return { type, index };
  };

  // Set random active line on interval
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveLine(getRandomLine());
      
      // Generate new particles if enabled
      if (enableParticles) {
        const newParticles = Array.from({ length: 5 }).map(() => ({
          x: Math.random() * width,
          y: Math.random() * height,
          size: Math.random() * 2 + 1,
          opacity: Math.random() * 0.7 + 0.3
        }));
        
        setParticles(prev => [...prev, ...newParticles].slice(-30)); // Keep maximum 30 particles
      }
    }, neonDuration * 1000);

    return () => clearInterval(interval);
  }, [neonDuration, rows, columns, width, height, enableParticles]);

  return (
    <div
      className={\`relative overflow-hidden \${className}\`}
      style={{
        width: \`\${width}px\`,
        height: \`\${height}px\`,
        backgroundColor,
      }}
    >
      {/* Grid lines - columns */}
      {Array.from({ length: columns + 1 }).map((_, i) => (
        <div
          key={\`col-\${i}\`}
          className="absolute top-0 bottom-0"
          style={{
            left: \`\${i * cellSize}px\`,
            width: '1px',
            backgroundColor: gridColor,
          }}
        />
      ))}

      {/* Grid lines - rows */}
      {Array.from({ length: rows + 1 }).map((_, i) => (
        <div
          key={\`row-\${i}\`}
          className="absolute left-0 right-0"
          style={{
            top: \`\${i * cellSize}px\`,
            height: '1px',
            backgroundColor: gridColor,
          }}
        />
      ))}

      {/* Particles effect */}
      {enableParticles && particles.map((particle, index) => (
        <motion.div
          key={\`particle-\${index}\`}
          className="absolute rounded-full"
          style={{
            left: particle.x,
            top: particle.y,
            width: particle.size,
            height: particle.size,
            backgroundColor: neonColor,
            opacity: particle.opacity,
            boxShadow: \`0 0 \${5 * glowIntensity}px \${neonColor}, 0 0 \${10 * glowIntensity}px \${neonColor}\`,
          }}
          animate={enablePulse ? {
            opacity: [particle.opacity, particle.opacity * 0.5, particle.opacity],
            scale: [1, 1.2, 1],
          } : {}}
          transition={enablePulse ? {
            repeat: Infinity,
            duration: 2,
            ease: "easeInOut",
          } : {}}
        />
      ))}

      {/* Neon effect */}
      {activeLine && activeLine.type === 'row' && (
        <motion.div
          className="absolute left-0"
          style={{
            top: \`\${activeLine.index * cellSize}px\`,
            height: '2px',
            width: '100%',
            backgroundColor: neonColor,
            boxShadow: \`0 0 \${10 * glowIntensity}px \${neonColor}, 0 0 \${20 * glowIntensity}px \${neonColor}\`,
          }}
          initial={{ scaleX: 0, x: '-100%' }}
          animate={{ scaleX: 1, x: '100%' }}
          transition={{ duration: neonDuration, ease: 'linear' }}
        />
      )}

      {activeLine && activeLine.type === 'column' && (
        <motion.div
          className="absolute top-0"
          style={{
            left: \`\${activeLine.index * cellSize}px\`,
            width: '2px',
            height: '100%',
            backgroundColor: neonColor,
            boxShadow: \`0 0 \${10 * glowIntensity}px \${neonColor}, 0 0 \${20 * glowIntensity}px \${neonColor}\`,
          }}
          initial={{ scaleY: 0, y: '-100%' }}
          animate={{ scaleY: 1, y: '100%' }}
          transition={{ duration: neonDuration, ease: 'linear' }}
        />
      )}
    </div>
  );
};

export default NeonGrid;`;

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        staggerChildren: 0.1 
      } 
    }
  };
  
  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { type: 'spring', stiffness: 300, damping: 24 }
    }
  };
  
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
    }
  };

  // Add Typewriter component with TypeScript types
  interface TypewriterProps {
    text: string;
    delay?: number;
    className?: string;
  }

  const Typewriter = ({ text, delay = 50, className = "" }: TypewriterProps) => {
    const [displayText, setDisplayText] = useState("");
    const [currentIndex, setCurrentIndex] = useState(0);
    
    useEffect(() => {
      if (currentIndex < text.length) {
        const timeout = setTimeout(() => {
          setDisplayText(prev => prev + text[currentIndex]);
          setCurrentIndex(currentIndex + 1);
        }, delay);
        
        return () => clearTimeout(timeout);
      }
    }, [currentIndex, delay, text]);
    
    return (
      <motion.p 
        className={className}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {displayText}
        {currentIndex < text.length && (
          <motion.span
            animate={{ opacity: [1, 0, 1] }}
            transition={{ repeat: Infinity, duration: 0.8 }}
            className="inline-block ml-1 h-4 w-2 bg-indigo-500"
          />
        )}
      </motion.p>
    );
  };

  return (
    <div className={`max-w-5xl mx-auto my-12 px-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
      {/* Enhanced navbar with gradient and blur effect */}
      <motion.div 
        className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-md ${darkMode ? 'bg-black/60' : 'bg-white/60'} border-b ${darkMode ? 'border-gray-800' : 'border-gray-200'}`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      >
        <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
          <motion.div 
            className="flex items-center gap-2" 
            whileHover={{ scale: 1.02 }} 
            whileTap={{ scale: 0.98 }}
          >
            <span className="text-xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
              Sonnet UI
            </span>
            <div className={`px-2 py-0.5 text-xs font-medium rounded-full ${darkMode ? 'bg-indigo-900/50 text-indigo-200' : 'bg-indigo-100 text-indigo-800'}`}>
              components
            </div>
          </motion.div>
          
          <div className="flex items-center gap-4">
            <motion.button
              onClick={() => handleCopy('https://github.com/yourusername/sonnet-ui', 'code')}
              className={`text-sm flex items-center gap-1 px-3 py-1.5 rounded-full ${darkMode ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900'}`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
              GitHub
            </motion.button>

            <motion.button
              className={`rounded-full p-2 ${darkMode ? 'bg-gray-800 text-gray-200' : 'bg-gray-100 text-gray-700'} shadow-md flex items-center justify-center`}
              onClick={() => window.open('https://twitter.com/intent/tweet?text=Check%20out%20this%20awesome%20Neon%20Grid%20component!&url=https://sonnet-ui.vercel.app')}
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path>
              </svg>
            </motion.button>
            
            <motion.button 
              className={`flex items-center justify-center h-8 w-8 rounded-full shadow-lg ${darkMode ? 'bg-gray-800' : 'bg-white border border-gray-200'}`}
              onClick={() => {
                const event = new CustomEvent('toggleTheme');
                window.dispatchEvent(event);
              }}
              whileHover={{ scale: 1.1, rotate: 15 }}
              whileTap={{ scale: 0.9 }}
              animate={darkMode ? { backgroundColor: '#1f2937' } : { backgroundColor: '#ffffff' }}
              transition={{ type: 'spring', stiffness: 300, damping: 15 }}
            >
              {darkMode ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-yellow-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              )}
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Ensure bottom space has consistent background */}
      <div className={`fixed inset-0 -z-10 ${darkMode ? 'bg-black' : 'bg-white'}`}></div>

      {/* Component title */}
      <motion.div 
        ref={titleRef}
        className="py-16 mt-16 text-center" 
        initial="hidden"
        animate={titleInView ? "visible" : "hidden"}
        variants={containerVariants}
      >
        <motion.h1 
          className="text-5xl sm:text-6xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 inline-block"
          variants={{
            hidden: { opacity: 0, y: 50 },
            visible: { 
              opacity: 1, 
              y: 0,
              transition: {
                type: "spring",
                stiffness: 200,
                damping: 20
              }
            }
          }}
          whileHover={{
            scale: 1.05,
            textShadow: "0 0 15px rgba(129, 140, 248, 0.5), 0 0 30px rgba(129, 140, 248, 0.3)",
            transition: {
              duration: 0.3,
              ease: "easeInOut"
            }
          }}
          animate={{
            y: [0, -5, 0],
            transition: {
              repeat: Infinity,
              repeatType: "mirror",
              duration: 3,
              ease: "easeInOut"
            }
          }}
        >
          Neon Grid
        </motion.h1>

        <Typewriter text="A sleek background effect with animated neon grid lines" delay={50} className={`text-xl ${darkMode ? 'text-gray-300' : 'text-gray-600'} max-w-2xl mx-auto mt-6 h-8`} />
        
        <motion.div
          className="flex flex-wrap gap-2 mt-8 justify-center"
          variants={{
            hidden: { opacity: 0 },
            visible: { 
              opacity: 1,
              transition: {
                staggerChildren: 0.1,
                delayChildren: 0.6
              }
            }
          }}
        >
          {["Neon", "Section", "Animation", "Background"].map((tag, index) => (
            <motion.span 
              key={tag}
              className={`px-3 py-1 rounded-full text-sm font-medium ${
                darkMode 
                  ? 'bg-gradient-to-r from-indigo-900 to-purple-900 text-indigo-100 border border-indigo-700' 
                  : 'bg-gradient-to-r from-indigo-50 to-purple-50 text-indigo-600 border border-indigo-100'
              }`}
              variants={{
                hidden: { opacity: 0, scale: 0.8, y: 20 },
                visible: { 
                  opacity: 1, 
                  scale: 1,
                  y: 0,
                  transition: {
                    type: "spring",
                    stiffness: 300,
                    damping: 15
                  }
                }
              }}
              whileHover={{ 
                y: -5, 
                boxShadow: "0 10px 25px -5px rgba(79, 70, 229, 0.3)",
                scale: 1.05
              }}
            >
              {tag}
            </motion.span>
          ))}
        </motion.div>
      </motion.div>

      {/* Preview / Code */}
      <motion.div 
        ref={previewRef}
        className="mb-20 w-full"
        initial="hidden"
        animate={previewInView ? "visible" : "hidden"}
        variants={{
          hidden: { opacity: 0, y: 40 },
          visible: { 
            opacity: 1, 
            y: 0,
            transition: {
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1]
            }
          }
        }}
      >
        {/* Elegant tab navigation */}
        <div className="flex justify-center mb-8">
          <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} border ${darkMode ? 'border-gray-700' : 'border-gray-200'} rounded-full p-1 flex shadow-sm`}>
            <motion.button
              onClick={() => setActiveTab('preview')}
              className={`relative rounded-full py-2 px-6 text-sm font-medium transition-all duration-75 ${
                activeTab === 'preview'
                  ? 'text-white'
                  : darkMode ? 'text-gray-400 hover:text-gray-200' : 'text-gray-500 hover:text-gray-900'
              }`}
              whileHover={activeTab !== 'preview' ? { scale: 1.03 } : {}}
              whileTap={{ scale: 0.98 }}
            >
              <span className="relative z-10 flex items-center">
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                Preview
              </span>
              {activeTab === 'preview' && (
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full"
                  layoutId="activeTabBg"
                  initial={false}
                  transition={{ 
                    type: "spring", 
                    bounce: 0.15,
                    duration: 0.4,
                    stiffness: 200, 
                    damping: 25 
                  }}
                  style={{ 
                    zIndex: 0,
                    willChange: "transform" 
                  }}
                />
              )}
            </motion.button>
            <motion.button
              onClick={() => setActiveTab('code')}
              className={`relative rounded-full py-2 px-6 text-sm font-medium transition-all duration-75 ${
                activeTab === 'code'
                  ? 'text-white'
                  : darkMode ? 'text-gray-400 hover:text-gray-200' : 'text-gray-500 hover:text-gray-900'
              }`}
              whileHover={activeTab !== 'code' ? { scale: 1.03 } : {}}
              whileTap={{ scale: 0.98 }}
            >
              <span className="relative z-10 flex items-center">
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
                Code
              </span>
              {activeTab === 'code' && (
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full"
                  layoutId="activeTabBg"
                  initial={false}
                  transition={{ 
                    type: "spring", 
                    bounce: 0.15,
                    duration: 0.4,
                    stiffness: 200, 
                    damping: 25 
                  }}
                  style={{ 
                    zIndex: 0,
                    willChange: "transform" 
                  }}
                />
              )}
            </motion.button>
          </div>
        </div>

        {/* Content area - Make the component have a frame with proper padding on all sides */}
        <div className={`overflow-hidden rounded-xl border ${darkMode ? 'border-gray-800' : 'border-gray-200'} shadow-lg`}>
          <AnimatePresence mode="wait" initial={false}>
            {activeTab === 'preview' ? (
              <motion.div 
                key="preview"
                className={`${darkMode ? 'bg-black' : 'bg-gray-50'} w-full h-[700px] relative p-8`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ 
                  duration: 0.25,
                  ease: [0.25, 0.1, 0.25, 1.0]
                }}
                style={{ willChange: "opacity" }}
              >
                <div className="w-full h-full overflow-hidden rounded-xl border border-gray-800 relative">
                  <NeonGrid 
                    {...config} 
                    className="w-full h-full absolute inset-0 mx-auto" 
                    neonColor={config.neonColor || "#4f46e5"}
                    gridColor={darkMode ? "rgba(200, 200, 200, 0.07)" : "rgba(100, 100, 100, 0.1)"}
                    glowIntensity={1.5}
                    enableParticles={true}
                    enablePulse={true}
                    backgroundColor={darkMode ? "black" : "#f9fafb"}
                  />
                  
                  <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
                    <motion.h2 
                      className="text-7xl md:text-8xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 mb-6"
                      animate={{
                        y: [0, -10, 0],
                        scale: [1, 1.02, 1],
                      }}
                      transition={{
                        repeat: Infinity,
                        repeatType: "mirror",
                        duration: 4,
                        ease: "easeInOut"
                      }}
                    >
                      What's cooler than Beams?
                    </motion.h2>
                    <motion.p 
                      className="text-6xl md:text-7xl mb-12 font-black text-transparent bg-clip-text bg-gradient-to-r from-violet-500 to-fuchsia-400"
                      initial={{ opacity: 0 }}
                      animate={{ 
                        opacity: 1,
                        textShadow: ["0 0 0px rgba(168, 85, 247, 0.5)", "0 0 15px rgba(168, 85, 247, 0.5)", "0 0 0px rgba(168, 85, 247, 0.5)"]
                      }}
                      transition={{ 
                        delay: 0.3,
                        textShadow: {
                          repeat: Infinity,
                          duration: 2,
                        }
                      }}
                    >
                      Exploding beams<motion.span className="text-fuchsia-400">.</motion.span>
                    </motion.p>
                    
                    <motion.p
                      className="text-sm font-medium italic text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 mb-6"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.6, duration: 0.5 }}
                    >
                      "Where pixels dream of electric neon sheep"
                    </motion.p>
                    
                    <motion.div
                      className="mt-6"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.8, duration: 0.5 }}
                    >
                      <motion.button
                        className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-lg font-medium px-8 py-4 rounded-lg shadow-xl"
                        whileHover={{ 
                          y: -3, 
                          boxShadow: "0 20px 25px -5px rgba(79, 70, 229, 0.4), 0 10px 10px -5px rgba(79, 70, 229, 0.1)"
                        }}
                        whileTap={{ y: 0 }}
                      >
                        Get Started
                      </motion.button>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="code"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ 
                  duration: 0.25,
                  ease: [0.25, 0.1, 0.25, 1.0]
                }}
                style={{ willChange: "opacity" }}
                className="relative"
              >
                <div className="bg-[#0B0B0F] py-3 px-4 flex justify-between items-center border-b border-gray-800">
                  <h3 className="font-medium text-gray-300 flex items-center text-sm">
                    <svg className="w-4 h-4 mr-2 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                    </svg>
                    Component Code
                  </h3>
                  <motion.button 
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1.5 rounded-md text-sm flex items-center shadow-md"
                    onClick={() => handleCopy(codeSnippet, 'code')}
                    whileHover={{ scale: 1.05, boxShadow: "0 10px 15px -3px rgba(79, 70, 229, 0.3)" }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {copiedState.code ? (
                      <>
                        <svg className="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        Copied!
                      </>
                    ) : (
                      <>
                        <svg className="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path d="M7 9a2 2 0 012-2h6a2 2 0 012 2v6a2 2 0 01-2 2H9a2 2 0 01-2-2V9z" />
                          <path d="M5 3a2 2 0 00-2 2v6a2 2 0 002 2V5h8a2 2 0 00-2-2H5z" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} />
                        </svg>
                        Copy Code
                      </>
                    )}
                  </motion.button>
                </div>
                <SyntaxHighlighter
                  language="jsx"
                  style={vscDarkPlus}
                  className="font-mono text-sm leading-relaxed !bg-[#0B0B0F] !p-8 !m-0"
                  showLineNumbers={true}
                  customStyle={{
                    borderRadius: '0',
                    fontSize: '15px',
                    fontFamily: 'JetBrains Mono, monospace',
                    backgroundColor: '#0B0B0F'
                  }}
                >
                  {codeSnippet}
                </SyntaxHighlighter>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Installation */}
      <motion.div 
        ref={installRef}
        className="mb-20"
        initial="hidden"
        animate={installInView ? "visible" : "hidden"}
        variants={{
          hidden: { opacity: 0, y: 40 },
          visible: { 
            opacity: 1, 
            y: 0,
            transition: {
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1]
            }
          }
        }}
      >
        <motion.h2 
          className="text-3xl font-bold mb-8 inline-block bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 pb-1 border-b-2 border-indigo-100"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          Installation
        </motion.h2>
        
        {/* Installation Tabs */}
        <div className="mb-8">
          <div className="flex space-x-2">
            <motion.button
              onClick={() => setActiveInstallTab('cli')}
              className={`relative px-5 py-2 rounded-lg font-medium text-sm ${
                activeInstallTab === 'cli'
                  ? 'text-white'
                  : darkMode ? 'text-gray-400 hover:text-gray-200' : 'text-gray-500 hover:text-gray-800'
              }`}
              whileHover={activeInstallTab !== 'cli' ? { scale: 1.05 } : {}}
              whileTap={{ scale: 0.95 }}
            >
              <span className="relative z-10">CLI</span>
              {activeInstallTab === 'cli' && (
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg shadow-md"
                  layoutId="activeInstallTabBg"
                  initial={false}
                  transition={{ type: "spring", stiffness: 250, damping: 25 }}
                  style={{ zIndex: 0 }}
                />
              )}
            </motion.button>
            <motion.button
              onClick={() => setActiveInstallTab('manual')}
              className={`relative px-5 py-2 rounded-lg font-medium text-sm ${
                activeInstallTab === 'manual'
                  ? 'text-white'
                  : darkMode ? 'text-gray-400 hover:text-gray-200' : 'text-gray-500 hover:text-gray-800'
              }`}
              whileHover={activeInstallTab !== 'manual' ? { scale: 1.05 } : {}}
              whileTap={{ scale: 0.95 }}
            >
              <span className="relative z-10">Manual</span>
              {activeInstallTab === 'manual' && (
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg shadow-md"
                  layoutId="activeInstallTabBg"
                  initial={false}
                  transition={{ type: "spring", stiffness: 250, damping: 25 }}
                  style={{ zIndex: 0 }}
                />
              )}
            </motion.button>
          </div>
        </div>
        
        <AnimatePresence mode="wait">
          {activeInstallTab === 'cli' ? (
            <motion.div
              key="cli"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="rounded-xl overflow-hidden shadow-lg"
            >
              <div className="bg-[#0B0B0F] py-3 px-4 flex justify-between items-center border-b border-gray-800">
                <h3 className="font-medium text-gray-200 flex items-center">
                  <svg className="w-4 h-4 mr-2 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  Install dependencies
                </h3>
                <motion.button 
                  className="text-gray-400 hover:text-white p-1 rounded"
                  onClick={() => handleCopy(cliInstallCode, 'cli')}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {copiedState.cli ? (
                    <svg className="h-5 w-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M7 9a2 2 0 012-2h6a2 2 0 012 2v6a2 2 0 01-2 2H9a2 2 0 01-2-2V9z" />
                      <path d="M5 3a2 2 0 00-2 2v6a2 2 0 002 2V5h8a2 2 0 00-2-2H5z" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} />
                    </svg>
                  )}
                </motion.button>
              </div>
              <SyntaxHighlighter
                language="bash"
                style={vscDarkPlus}
                className="font-mono text-base leading-relaxed !bg-[#0B0B0F] !p-6 !m-0"
                customStyle={{
                  borderRadius: '0',
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: '16px'
                }}
              >
                {cliInstallCode}
              </SyntaxHighlighter>
            </motion.div>
          ) : (
            <motion.div
              key="manual"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="rounded-xl overflow-hidden shadow-lg"
            >
              <div className="bg-[#0B0B0F] py-3 px-4 flex justify-between items-center border-b border-gray-800">
                <h3 className="font-medium text-gray-200 flex items-center">
                  <svg className="w-4 h-4 mr-2 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                  Add component to project
                </h3>
                <motion.button 
                  className="text-gray-400 hover:text-white p-1 rounded"
                  onClick={() => handleCopy(manualInstallCode, 'manual')}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {copiedState.manual ? (
                    <svg className="h-5 w-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M7 9a2 2 0 012-2h6a2 2 0 012 2v6a2 2 0 01-2 2H9a2 2 0 01-2-2V9z" />
                      <path d="M5 3a2 2 0 00-2 2v6a2 2 0 002 2V5h8a2 2 0 00-2-2H5z" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} />
                    </svg>
                  )}
                </motion.button>
              </div>
              <SyntaxHighlighter
                language="tsx"
                style={vscDarkPlus}
                className="font-mono text-base leading-relaxed !bg-[#0B0B0F] !p-6 !m-0"
                customStyle={{
                  borderRadius: '0',
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: '16px'
                }}
              >
                {manualInstallCode}
              </SyntaxHighlighter>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Source code */}
      <motion.div 
        ref={sourceRef}
        className="mb-20"
        initial="hidden"
        animate={sourceInView ? "visible" : "hidden"}
        variants={{
          hidden: { opacity: 0, y: 40 },
          visible: { 
            opacity: 1, 
            y: 0,
            transition: {
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1]
            }
          }
        }}
      >
        <motion.h2 
          className="text-3xl font-bold mb-4 inline-block bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 pb-1 border-b-2 border-indigo-100"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          Source Code
        </motion.h2>
        
        <motion.div 
          className="flex items-center mb-6 text-sm text-gray-500"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <svg className="w-4 h-4 mr-2 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
          </svg>
          components/ui/neon-grid.tsx
        </motion.div>
        
        <div className="relative rounded-xl overflow-hidden border border-gray-200 shadow-lg">
          {!isSourceExpanded ? (
            <div className="bg-[#0B0B0F] text-gray-300 relative">
              <SyntaxHighlighter
                language="tsx"
                style={vscDarkPlus}
                className="font-mono text-sm leading-relaxed !bg-[#0B0B0F] !p-6 !m-0 max-h-64 overflow-hidden opacity-60"
                showLineNumbers={true}
                customStyle={{
                  borderRadius: '0',
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: '15px',
                  maskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 50%, rgba(0,0,0,0))'
                }}
              >
                {sourceCode.split('\n').slice(0, 15).join('\n') + '\n// ...'}
              </SyntaxHighlighter>
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.button
                  onClick={() => setIsSourceExpanded(true)}
                  className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium px-6 py-3 rounded-lg shadow-xl"
                  whileHover={{ 
                    y: -3, 
                    boxShadow: "0 20px 25px -5px rgba(79, 70, 229, 0.4), 0 10px 10px -5px rgba(79, 70, 229, 0.1)"
                  }}
                  whileTap={{ y: 0 }}
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ 
                    scale: 1, 
                    opacity: 1,
                    transition: {
                      type: "spring",
                      stiffness: 300,
                      damping: 20
                    }
                  }}
                >
                  <span className="flex items-center">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                    </svg>
                    Expand Code
                  </span>
                </motion.button>
              </div>
            </div>
          ) : (
            <motion.div 
              className="relative"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <div className="bg-[#0B0B0F] py-3 px-4 flex justify-between items-center border-b border-gray-800">
                <h3 className="font-medium text-gray-200 flex items-center">
                  <svg className="w-4 h-4 mr-2 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                  </svg>
                  Full Source Code
                </h3>
                <div className="flex items-center space-x-2">
                  <motion.button 
                    className="text-gray-400 hover:text-white p-1 rounded flex items-center text-xs"
                    onClick={() => handleCopy(sourceCode, 'source')}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    {copiedState.source ? (
                      <>
                        <svg className="h-4 w-4 mr-1 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-green-400">Copied!</span>
                      </>
                    ) : (
                      <>
                        <svg className="h-4 w-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path d="M7 9a2 2 0 012-2h6a2 2 0 012 2v6a2 2 0 01-2 2H9a2 2 0 01-2-2V9z" />
                          <path d="M5 3a2 2 0 00-2 2v6a2 2 0 002 2V5h8a2 2 0 00-2-2H5z" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} />
                        </svg>
                        <span>Copy</span>
                      </>
                    )}
                  </motion.button>
                  <motion.button
                    onClick={() => setIsSourceExpanded(false)}
                    className="text-gray-400 hover:text-white p-1 rounded flex items-center text-xs"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <svg className="h-4 w-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                    <span>Collapse</span>
                  </motion.button>
                </div>
              </div>
              <SyntaxHighlighter
                language="tsx"
                style={vscDarkPlus}
                className="font-mono text-sm leading-relaxed !bg-[#0B0B0F] !p-6 !m-0"
                showLineNumbers={true}
                customStyle={{
                  borderRadius: '0',
                  maxHeight: '70vh',
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: '15px'
                }}
              >
                {sourceCode}
              </SyntaxHighlighter>
            </motion.div>
          )}
        </div>
      </motion.div>

      {/* Props */}
      <motion.div 
        ref={propsRef}
        className="my-20"
        initial="hidden"
        animate={propsInView ? "visible" : "hidden"}
        variants={{
          hidden: { opacity: 0, y: 40 },
          visible: { 
            opacity: 1, 
            y: 0,
            transition: {
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1]
            }
          }
        }}
      >
        <motion.h2 
          className="text-3xl font-bold mb-8 inline-block bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 pb-1 border-b-2 border-indigo-100"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          Props
        </motion.h2>
        
        <div className={`rounded-xl shadow-lg border ${darkMode ? 'border-gray-800 bg-[#0B0B0F]' : 'border-gray-200 bg-white'} overflow-hidden`}>
          <div className={`flex items-center px-6 py-3 ${darkMode ? 'bg-[#121218] border-gray-800' : 'bg-gray-50 border-gray-100'} border-b`}>
            <span className={`px-3 py-1 text-xs font-medium ${darkMode ? 'bg-indigo-900/70 text-indigo-200' : 'bg-indigo-100 text-indigo-800'} rounded-full`}>NeonGrid</span>
            <span className={`ml-3 text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Component Props</span>
          </div>
          
          <div className="overflow-x-auto">
            <table className={`min-w-full divide-y ${darkMode ? 'divide-gray-800' : 'divide-gray-200'}`}>
              <thead className={darkMode ? 'bg-[#121218]' : 'bg-gray-50'}>
                <tr>
                  <th scope="col" className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-400' : 'text-gray-500'} uppercase tracking-wider`}>
                    Prop
                  </th>
                  <th scope="col" className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-400' : 'text-gray-500'} uppercase tracking-wider`}>
                    Type
                  </th>
                  <th scope="col" className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-400' : 'text-gray-500'} uppercase tracking-wider`}>
                    Default
                  </th>
                  <th scope="col" className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-400' : 'text-gray-500'} uppercase tracking-wider`}>
                    Description
                  </th>
                </tr>
              </thead>
              <tbody className={`${darkMode ? 'bg-[#0B0B0F] divide-y divide-gray-800' : 'bg-white divide-y divide-gray-200'}`}>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-indigo-500">
                    rows
                  </td>
                  <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-gray-300' : 'text-gray-500'}`}>
                    <span className={`px-2 py-1 text-xs ${darkMode ? 'bg-gray-800 text-gray-300' : 'bg-gray-100 text-gray-800'} rounded font-mono`}>number</span>
                  </td>
                  <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-gray-300' : 'text-gray-500'}`}>
                    <code className={`text-xs ${darkMode ? 'bg-gray-800' : 'bg-gray-50'} px-1 py-0.5 rounded`}>20</code>
                  </td>
                  <td className={`px-6 py-4 text-sm ${darkMode ? 'text-gray-300' : 'text-gray-500'}`}>
                    Number of horizontal grid rows
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-indigo-500">
                    columns
                  </td>
                  <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-gray-300' : 'text-gray-500'}`}>
                    <span className={`px-2 py-1 text-xs ${darkMode ? 'bg-gray-800 text-gray-300' : 'bg-gray-100 text-gray-800'} rounded font-mono`}>number</span>
                  </td>
                  <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-gray-300' : 'text-gray-500'}`}>
                    <code className={`text-xs ${darkMode ? 'bg-gray-800' : 'bg-gray-50'} px-1 py-0.5 rounded`}>20</code>
                  </td>
                  <td className={`px-6 py-4 text-sm ${darkMode ? 'text-gray-300' : 'text-gray-500'}`}>
                    Number of vertical grid columns
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-indigo-500">
                    cellSize
                  </td>
                  <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-gray-300' : 'text-gray-500'}`}>
                    <span className={`px-2 py-1 text-xs ${darkMode ? 'bg-gray-800 text-gray-300' : 'bg-gray-100 text-gray-800'} rounded font-mono`}>number</span>
                  </td>
                  <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-gray-300' : 'text-gray-500'}`}>
                    <code className={`text-xs ${darkMode ? 'bg-gray-800' : 'bg-gray-50'} px-1 py-0.5 rounded`}>40</code>
                  </td>
                  <td className={`px-6 py-4 text-sm ${darkMode ? 'text-gray-300' : 'text-gray-500'}`}>
                    Size of each grid cell in pixels
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-indigo-500">
                    gridColor
                  </td>
                  <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-gray-300' : 'text-gray-500'}`}>
                    <span className={`px-2 py-1 text-xs ${darkMode ? 'bg-gray-800 text-gray-300' : 'bg-gray-100 text-gray-800'} rounded font-mono`}>string</span>
                  </td>
                  <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-gray-300' : 'text-gray-500'} font-mono text-xs`}>
                    <code className={`text-xs ${darkMode ? 'bg-gray-800' : 'bg-gray-50'} px-1 py-0.5 rounded`}>rgba(200, 200, 200, 0.1)</code>
                  </td>
                  <td className={`px-6 py-4 text-sm ${darkMode ? 'text-gray-300' : 'text-gray-500'}`}>
                    Color of the grid lines
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-indigo-500">
                    neonColor
                  </td>
                  <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-gray-300' : 'text-gray-500'}`}>
                    <span className={`px-2 py-1 text-xs ${darkMode ? 'bg-gray-800 text-gray-300' : 'bg-gray-100 text-gray-800'} rounded font-mono`}>string</span>
                  </td>
                  <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-gray-300' : 'text-gray-500'}`}>
                    <code className={`text-xs ${darkMode ? 'bg-gray-800' : 'bg-gray-50'} px-1 py-0.5 rounded`}>#00ffff</code>
                  </td>
                  <td className={`px-6 py-4 text-sm ${darkMode ? 'text-gray-300' : 'text-gray-500'}`}>
                    Color of the traveling neon effect
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-indigo-500">
                    neonDuration
                  </td>
                  <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-gray-300' : 'text-gray-500'}`}>
                    <span className={`px-2 py-1 text-xs ${darkMode ? 'bg-gray-800 text-gray-300' : 'bg-gray-100 text-gray-800'} rounded font-mono`}>number</span>
                  </td>
                  <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-gray-300' : 'text-gray-500'}`}>
                    <code className={`text-xs ${darkMode ? 'bg-gray-800' : 'bg-gray-50'} px-1 py-0.5 rounded`}>3</code>
                  </td>
                  <td className={`px-6 py-4 text-sm ${darkMode ? 'text-gray-300' : 'text-gray-500'}`}>
                    Duration of the neon travel animation in seconds
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-indigo-500">
                    glowIntensity
                  </td>
                  <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-gray-300' : 'text-gray-500'}`}>
                    <span className={`px-2 py-1 text-xs ${darkMode ? 'bg-gray-800 text-gray-300' : 'bg-gray-100 text-gray-800'} rounded font-mono`}>number</span>
                  </td>
                  <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-gray-300' : 'text-gray-500'}`}>
                    <code className={`text-xs ${darkMode ? 'bg-gray-800' : 'bg-gray-50'} px-1 py-0.5 rounded`}>1</code>
                  </td>
                  <td className={`px-6 py-4 text-sm ${darkMode ? 'text-gray-300' : 'text-gray-500'}`}>
                    Intensity of the glow effect
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-indigo-500">
                    enableParticles
                  </td>
                  <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-gray-300' : 'text-gray-500'}`}>
                    <span className={`px-2 py-1 text-xs ${darkMode ? 'bg-gray-800 text-gray-300' : 'bg-gray-100 text-gray-800'} rounded font-mono`}>boolean</span>
                  </td>
                  <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-gray-300' : 'text-gray-500'}`}>
                    <code className={`text-xs ${darkMode ? 'bg-gray-800' : 'bg-gray-50'} px-1 py-0.5 rounded`}>false</code>
                  </td>
                  <td className={`px-6 py-4 text-sm ${darkMode ? 'text-gray-300' : 'text-gray-500'}`}>
                    Whether to enable particles effect
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-indigo-500">
                    enablePulse
                  </td>
                  <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-gray-300' : 'text-gray-500'}`}>
                    <span className={`px-2 py-1 text-xs ${darkMode ? 'bg-gray-800 text-gray-300' : 'bg-gray-100 text-gray-800'} rounded font-mono`}>boolean</span>
                  </td>
                  <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? 'text-gray-300' : 'text-gray-500'}`}>
                    <code className={`text-xs ${darkMode ? 'bg-gray-800' : 'bg-gray-50'} px-1 py-0.5 rounded`}>false</code>
                  </td>
                  <td className={`px-6 py-4 text-sm ${darkMode ? 'text-gray-300' : 'text-gray-500'}`}>
                    Whether to enable pulse effect
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        
        {/* Interactive props editor - Improved styling to match theme */}
        <motion.div 
          className={`mt-8 p-6 rounded-xl shadow-lg border ${darkMode ? 'border-gray-800 bg-[#0B0B0F]' : 'border-gray-200 bg-white'}`}
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0 }
          }}
        >
          <h3 className={`text-lg font-medium mb-6 ${darkMode ? 'text-gray-200 border-gray-800' : 'text-gray-800 border-gray-200'} border-b pb-2 bg-clip-text ${darkMode ? '' : 'text-transparent bg-gradient-to-r from-indigo-600 to-purple-600'}`}>
            <span className={`${darkMode ? '' : 'bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600'}`}>Interactive Props Editor</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div 
              className="group"
              whileHover={{ y: -2 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <label className={`block text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'} mb-2`}>Rows</label>
              <input
                type="range"
                name="rows"
                value={config.rows}
                onChange={handleChange}
                min="5"
                max="50"
                className={`w-full h-2 ${darkMode ? 'bg-gray-800' : 'bg-gray-200'} rounded-lg appearance-none cursor-pointer accent-indigo-600`}
              />
              <div className="flex justify-between mt-1">
                <span className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>5</span>
                <span className={`text-xs font-medium ${darkMode ? 'bg-indigo-900/70 text-indigo-200' : 'bg-indigo-100 text-indigo-800'} px-2 py-0.5 rounded-full`}>{config.rows}</span>
                <span className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>50</span>
              </div>
            </motion.div>
            <motion.div 
              className="group"
              whileHover={{ y: -2 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <label className={`block text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'} mb-2`}>Columns</label>
              <input
                type="range"
                name="columns"
                value={config.columns}
                onChange={handleChange}
                min="5"
                max="50"
                className={`w-full h-2 ${darkMode ? 'bg-gray-800' : 'bg-gray-200'} rounded-lg appearance-none cursor-pointer accent-indigo-600`}
              />
              <div className="flex justify-between mt-1">
                <span className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>5</span>
                <span className={`text-xs font-medium ${darkMode ? 'bg-indigo-900/70 text-indigo-200' : 'bg-indigo-100 text-indigo-800'} px-2 py-0.5 rounded-full`}>{config.columns}</span>
                <span className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>50</span>
              </div>
            </motion.div>
            <motion.div 
              className="group"
              whileHover={{ y: -2 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <label className={`block text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'} mb-2`}>Cell Size (px)</label>
              <input
                type="range"
                name="cellSize"
                value={config.cellSize}
                onChange={handleChange}
                min="10"
                max="100"
                className={`w-full h-2 ${darkMode ? 'bg-gray-800' : 'bg-gray-200'} rounded-lg appearance-none cursor-pointer accent-indigo-600`}
              />
              <div className="flex justify-between mt-1">
                <span className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>10px</span>
                <span className={`text-xs font-medium ${darkMode ? 'bg-indigo-900/70 text-indigo-200' : 'bg-indigo-100 text-indigo-800'} px-2 py-0.5 rounded-full`}>{config.cellSize}px</span>
                <span className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>100px</span>
              </div>
            </motion.div>
            <motion.div 
              className="group"
              whileHover={{ y: -2 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <label className={`block text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'} mb-2`}>Animation Duration (s)</label>
              <input
                type="range"
                name="neonDuration"
                value={config.neonDuration}
                onChange={handleChange}
                min="1"
                max="10"
                step="0.5"
                className={`w-full h-2 ${darkMode ? 'bg-gray-800' : 'bg-gray-200'} rounded-lg appearance-none cursor-pointer accent-indigo-600`}
              />
              <div className="flex justify-between mt-1">
                <span className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>1s</span>
                <span className={`text-xs font-medium ${darkMode ? 'bg-indigo-900/70 text-indigo-200' : 'bg-indigo-100 text-indigo-800'} px-2 py-0.5 rounded-full`}>{config.neonDuration}s</span>
                <span className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>10s</span>
              </div>
            </motion.div>
            <motion.div 
              className="group"
              whileHover={{ y: -2 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <label className={`block text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'} mb-2`}>Neon Color</label>
              <div className="flex items-center space-x-3">
                <input
                  type="color"
                  name="neonColor"
                  value={config.neonColor}
                  onChange={handleChange}
                  className={`h-8 w-8 rounded border ${darkMode ? 'border-gray-700' : 'border-gray-300'} cursor-pointer bg-transparent`}
                />
                <input
                  type="text"
                  name="neonColor"
                  value={config.neonColor}
                  onChange={handleChange}
                  className={`flex-1 px-3 py-2 border ${darkMode ? 'bg-gray-800 border-gray-700 text-gray-200' : 'bg-white border-gray-300 text-gray-700'} focus:ring-indigo-500 focus:border-indigo-500 rounded-md focus:ring-2 transition-all text-sm`}
                />
              </div>
            </motion.div>
            <motion.div 
              className="group"
              whileHover={{ y: -2 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <label className={`block text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'} mb-2`}>Grid Color</label>
              <input
                type="text"
                name="gridColor"
                value={config.gridColor}
                onChange={handleChange}
                className={`w-full px-3 py-2 border ${darkMode ? 'bg-gray-800 border-gray-700 text-gray-200' : 'bg-white border-gray-300 text-gray-700'} focus:ring-indigo-500 focus:border-indigo-500 rounded-md focus:ring-2 transition-all text-sm`}
              />
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}; 