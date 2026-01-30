'use client';

import { useState, useEffect, useRef } from 'react';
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

// Direction types for snake movement
type Direction = 'up' | 'right' | 'down' | 'left';

// Position interface
interface Position {
  x: number;
  y: number;
}

export const NeonGrid = ({
  rows = 30,
  columns = 30,
  cellSize = 20,
  gridColor = 'rgba(200, 200, 200, 0.05)',
  neonColor = '#00ffff',
  neonDuration = 3,
  backgroundColor = 'white',
  className = '',
  glowIntensity = 0.8,
  enableParticles = true,
  enablePulse = false,
}: NeonGridProps) => {
  // Trail state
  const [trail, setTrail] = useState<Position[]>([]);
  const [particles, setParticles] = useState<Array<{ x: number; y: number; size: number; opacity: number; color: string }>>([]);
  const directionRef = useRef<Direction>('right');
  const lastUpdateRef = useRef<number>(0);
  const requestRef = useRef<number>(0);
  const lastTurnRef = useRef<number>(0);
  const trailLength = 30; // Length of the trail
  const moveSpeed = 60; // Movement speed (ms)
  const borderBuffer = 2; // Distance from border to trigger turn

  // Default theme color
  const defaultThemeColor = '#00ffff'; // Default cyan color
  const snakeColor = neonColor || defaultThemeColor;

  // Colors for the trail effect - use neonColor for the snake
  const colors = [
    neonColor, // Use the provided neonColor
    neonColor, // Keep it consistent for the trail
    neonColor, // No gradient needed, just the theme color
  ];

  // Calculate container size
  const width = columns * cellSize;
  const height = rows * cellSize;

  // Initialize at a random position
  useEffect(() => {
    // Start at a position away from borders for better visibility
    const startX = Math.floor(columns * 0.25) + Math.floor(Math.random() * (columns * 0.5));
    const startY = Math.floor(rows * 0.25) + Math.floor(Math.random() * (rows * 0.5));
    
    // Initialize trail with the starting position
    setTrail([{ x: startX, y: startY }]);
    
    // Choose a random initial direction
    const directions: Direction[] = ['right', 'down', 'left', 'up'];
    directionRef.current = directions[Math.floor(Math.random() * directions.length)];
    
    return () => {
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
    };
  }, [columns, rows]);

  // Check if position is near border
  const isNearBorder = (x: number, y: number): boolean => {
    return (
      x <= borderBuffer || 
      x >= columns - borderBuffer || 
      y <= borderBuffer || 
      y >= rows - borderBuffer
    );
  };

  // Get direction away from borders
  const getDirectionAwayFromBorder = (x: number, y: number, currentDir: Direction): Direction => {
    // Calculate center of grid
    const centerX = columns / 2;
    const centerY = rows / 2;
    
    // Determine which directions would move toward center
    const possibleDirections: Direction[] = [];
    
    if (x < centerX && currentDir !== 'left') possibleDirections.push('right');
    if (x > centerX && currentDir !== 'right') possibleDirections.push('left');
    if (y < centerY && currentDir !== 'up') possibleDirections.push('down');
    if (y > centerY && currentDir !== 'down') possibleDirections.push('up');
    
    // If no good directions, just choose any direction that's not the opposite
    if (possibleDirections.length === 0) {
      const allDirections: Direction[] = ['up', 'right', 'down', 'left'];
      const oppositeDir = getOppositeDirection(currentDir);
      return allDirections.filter(d => d !== oppositeDir)[Math.floor(Math.random() * 3)];
    }
    
    // Choose random direction from possibilities
    return possibleDirections[Math.floor(Math.random() * possibleDirections.length)];
  };

  // Get opposite direction
  const getOppositeDirection = (dir: Direction): Direction => {
    switch (dir) {
      case 'up': return 'down';
      case 'right': return 'left';
      case 'down': return 'up';
      case 'left': return 'right';
    }
  };

  // Move to next position following grid lines
  const moveToNextPosition = () => {
    setTrail(prevTrail => {
      if (!prevTrail.length) return prevTrail;
      
      const currentPos = prevTrail[0]; // Head of the trail
      const direction = directionRef.current;
      
      // Calculate next position based on direction
      let nextX = currentPos.x;
      let nextY = currentPos.y;
      
      switch (direction) {
        case 'up':
          nextY = Math.max(0, currentPos.y - 1);
          break;
        case 'right':
          nextX = Math.min(columns, currentPos.x + 1);
          break;
        case 'down':
          nextY = Math.min(rows, currentPos.y + 1);
          break;
        case 'left':
          nextX = Math.max(0, currentPos.x - 1);
          break;
      }

      // Handle edge cases and near-border behavior more aggressively
      if (isNearBorder(nextX, nextY)) {
        // Get direction that leads away from border
        directionRef.current = getDirectionAwayFromBorder(nextX, nextY, direction);
        lastTurnRef.current = 0;
        
        // Recalculate next position with new direction
        nextX = currentPos.x;
        nextY = currentPos.y;
        
        switch (directionRef.current) {
          case 'up':
            nextY = Math.max(0, currentPos.y - 1);
            break;
          case 'right':
            nextX = Math.min(columns, currentPos.x + 1);
            break;
          case 'down':
            nextY = Math.min(rows, currentPos.y + 1);
            break;
          case 'left':
            nextX = Math.max(0, currentPos.x - 1);
            break;
        }
      } else {
        // Normal zigzag pattern if not near border
        lastTurnRef.current += 1;
        
        // Change direction after traveling 1-3 grid cells
        if (lastTurnRef.current >= Math.floor(Math.random() * 3) + 1) {
          changeDirection();
          lastTurnRef.current = 0;
        }
      }
      
      // Make sure we never reach the actual border by wrapping around if needed
      if (nextX <= 0) nextX = 1;
      if (nextX >= columns) nextX = columns - 1;
      if (nextY <= 0) nextY = 1;
      if (nextY >= rows) nextY = rows - 1;
      
      // Create new trail with the new position at the front, and maintain length
      const newTrail = [{ x: nextX, y: nextY }, ...prevTrail];
      if (newTrail.length > trailLength) {
        newTrail.pop();
      }
      
      // Add particles
      if (enableParticles) {
        setParticles(prev => {
          const newParticles = Array.from({ length: 1 }).map(() => ({
            x: nextX * cellSize + (Math.random() * 4 - 2),
            y: nextY * cellSize + (Math.random() * 4 - 2),
            size: Math.random() * 0.6 + 0.2, // Very small particles
            opacity: Math.random() * 0.4 + 0.3,
            color: snakeColor
          }));
          
          return [...prev, ...newParticles].slice(-10);
        });
      }
      
      return newTrail;
    });
  };
  
  // Change direction to maintain zigzag pattern
  const changeDirection = () => {
    const currentDir = directionRef.current;
    
    // If moving horizontally, switch to vertical
    if (currentDir === 'left' || currentDir === 'right') {
      directionRef.current = Math.random() > 0.5 ? 'up' : 'down';
    } 
    // If moving vertically, switch to horizontal
    else {
      directionRef.current = Math.random() > 0.5 ? 'left' : 'right';
    }
  };

  // Animation frame loop - this keeps running indefinitely
  useEffect(() => {
    const animate = (time: number) => {
      if (time - lastUpdateRef.current > moveSpeed) {
        lastUpdateRef.current = time;
        moveToNextPosition();
      }
      
      requestRef.current = requestAnimationFrame(animate);
    };
    
    requestRef.current = requestAnimationFrame(animate);
    
    // Cleanup function to prevent memory leaks
    return () => {
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
    };
  }, [moveSpeed]);

  return (
    <div
      className={`relative overflow-visible ${className}`}
      style={{
        width: `${width}px`,
        height: `${height}px`,
        backgroundColor,
        margin: '0 auto',
        maxWidth: '100%',
      }}
    >
      {/* Grid lines - columns (very subtle) */}
      {Array.from({ length: columns + 1 }).map((_, i) => (
        <div
          key={`col-${i}`}
          className="absolute top-0 bottom-0"
          style={{
            left: `${i * cellSize}px`,
            width: '0.5px',
            backgroundColor: gridColor,
          }}
        />
      ))}

      {/* Grid lines - rows (very subtle) */}
      {Array.from({ length: rows + 1 }).map((_, i) => (
        <div
          key={`row-${i}`}
          className="absolute left-0 right-0"
          style={{
            top: `${i * cellSize}px`,
            height: '0.5px',
            backgroundColor: gridColor,
          }}
        />
      ))}

      {/* Neon trail segments */}
      {trail.slice(0, -1).map((position, idx) => {
        const nextPosition = trail[idx + 1];
        if (!nextPosition) return null;

        // Calculate trail segment properties
        const x1 = position.x * cellSize;
        const y1 = position.y * cellSize;
        const x2 = nextPosition.x * cellSize;
        const y2 = nextPosition.y * cellSize;
        
        // Calculate segment length and angle
        const dx = x2 - x1;
        const dy = y2 - y1;
        const length = Math.sqrt(dx * dx + dy * dy);
        const angle = Math.atan2(dy, dx) * (180 / Math.PI);
        
        // Use snakeColor for all segments
        const segmentColor = snakeColor;
        
        // Opacity decreases as we go further from head
        const opacity = 1 - (idx / trailLength);
        
        return (
          <div
            key={`segment-${idx}`}
            className="absolute"
            style={{
              left: `${x1}px`,
              top: `${y1}px`,
              width: `${length}px`,
              height: '1px',
              backgroundColor: segmentColor,
              boxShadow: `0 0 ${3 * glowIntensity}px ${segmentColor}, 0 0 ${5 * glowIntensity}px ${segmentColor}`,
              opacity: Math.max(0.3, opacity),
              transform: `rotate(${angle}deg)`,
              transformOrigin: 'left center',
              willChange: 'transform',
              zIndex: 10 - idx, // Higher z-index for segments closer to head
            }}
          />
        );
      })}

      {/* Trail head (brightest point) */}
      {trail.length > 0 && (
        <div
          className="absolute"
          style={{
            left: `${trail[0].x * cellSize}px`,
            top: `${trail[0].y * cellSize}px`,
            width: '2px',
            height: '2px',
            borderRadius: '50%',
            backgroundColor: snakeColor,
            boxShadow: `0 0 ${5 * glowIntensity}px ${snakeColor}, 0 0 ${8 * glowIntensity}px ${snakeColor}`,
            transform: 'translate(-50%, -50%)',
            zIndex: 20,
          }}
        />
      )}

      {/* Particles effect */}
      {enableParticles && particles.map((particle, index) => (
        <motion.div
          key={`particle-${index}`}
          className="absolute rounded-full"
          style={{
            left: particle.x,
            top: particle.y,
            width: particle.size,
            height: particle.size,
            backgroundColor: snakeColor,
            opacity: particle.opacity,
            boxShadow: `0 0 ${1 * glowIntensity}px ${snakeColor}, 0 0 ${1.5 * glowIntensity}px ${snakeColor}`,
            willChange: 'transform, opacity',
            transform: 'translateZ(0)',
            zIndex: 5,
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

      {/* Centered text with theme colors */}
      <div 
        className="absolute"
        style={{
          left: '50%',
          top: '40%',
          transform: 'translate(-50%, -50%)',
          zIndex: 30,
          textAlign: 'center',
          pointerEvents: 'none'
        }}
      >
        <div 
          className="text-center text-5xl font-black tracking-wider"
          style={{
            fontFamily: "'Montserrat', 'Inter', sans-serif",
            background: 'linear-gradient(to right, #6366f1, #a855f7, #ec4899)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            textShadow: '0 0 15px rgba(139, 92, 246, 0.4)',
            letterSpacing: '0.05em',
            whiteSpace: 'nowrap',
            padding: '0.2em 0',
            lineHeight: '1.3',
            height: 'auto'
          }}
        >
          "Digital Euphoria"
        </div>
      </div>
    </div>
  );
};

export default NeonGrid; 