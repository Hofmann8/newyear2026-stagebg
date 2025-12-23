'use client';

import { useEffect, useState, useMemo } from 'react';
import Particles, { initParticlesEngine } from '@tsparticles/react';
import { loadSlim } from '@tsparticles/slim';
import { motion } from 'framer-motion';

interface GalaBackgroundProps {
  children?: React.ReactNode;
  showHexGrid?: boolean;
}

export default function GalaBackground({ children }: GalaBackgroundProps) {
  const [init, setInit] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => {
      setInit(true);
    });
  }, []);

  // Generate random positions for decorative elements
  const gems = useMemo(() => [
    { top: '8%', left: '8%', color: '#00f2ff', char: '◆', size: '3vw', delay: 0 },
    { top: '12%', right: '12%', color: '#ff00cc', char: '◆', size: '3vw', delay: 1 },
    { top: '25%', left: '5%', color: '#ffd700', char: '◆', size: '3vw', delay: 2 },
    { top: '30%', right: '8%', color: '#4ecdc4', char: '◆', size: '3vw', delay: 3 },
    { top: '50%', left: '3%', color: '#ff6b6b', char: '◆', size: '3vw', delay: 4 },
    { top: '55%', right: '5%', color: '#00f2ff', char: '◆', size: '3vw', delay: 5 },
    { top: '5%', left: '25%', color: '#ffffff', char: '✦', size: '2vw', delay: 6 },
    { top: '10%', right: '30%', color: '#ffd700', char: '✦', size: '2vw', delay: 7 },
    { top: '20%', left: '15%', color: '#ff00cc', char: '✦', size: '2.5vw', delay: 8 },
    { top: '18%', right: '20%', color: '#00f2ff', char: '✦', size: '2.5vw', delay: 9 },
    { top: '35%', left: '2%', color: '#ffd700', char: '✧', size: '2vw', delay: 10 },
    { top: '40%', right: '3%', color: '#ff00cc', char: '✧', size: '2vw', delay: 11 },
  ], []);

  const orbs = useMemo(() => [
    { width: '35vw', height: '35vw', top: '5%', left: '-10%', color: 'rgba(0, 242, 255, 0.4)', delay: 0 },
    { width: '30vw', height: '30vw', top: '15%', right: '-8%', color: 'rgba(255, 0, 204, 0.4)', delay: 2 },
    { width: '40vw', height: '40vw', bottom: '-15%', left: '25%', color: 'rgba(139, 46, 139, 0.5)', delay: 4 },
    { width: '25vw', height: '25vw', top: '45%', left: '5%', color: 'rgba(0, 150, 255, 0.35)', delay: 1 },
  ], []);

  const beams = useMemo(() => [
    { left: '5%', rotate: -20, color: 'rgba(0, 242, 255, 0.25)', delay: 0 },
    { left: '25%', rotate: -6, color: 'rgba(255, 215, 0, 0.2)', delay: 1 },
    { left: '45%', rotate: 0, color: 'rgba(255, 0, 204, 0.2)', delay: 2 },
    { left: '65%', rotate: 6, color: 'rgba(255, 215, 0, 0.2)', delay: 3 },
    { left: '85%', rotate: 18, color: 'rgba(0, 242, 255, 0.25)', delay: 4 },
  ], []);

  return (
    <div className="relative w-full h-full min-h-screen overflow-hidden" style={{ backgroundColor: '#0a0a1a' }}>
      
      {/* Animated gradient background */}
      <div 
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 120% 80% at 50% 120%, rgba(139, 46, 139, 0.5) 0%, transparent 50%),
            radial-gradient(ellipse 80% 60% at 20% 80%, rgba(0, 100, 200, 0.3) 0%, transparent 40%),
            radial-gradient(ellipse 80% 60% at 80% 80%, rgba(200, 0, 100, 0.3) 0%, transparent 40%),
            radial-gradient(ellipse 100% 100% at 50% 0%, rgba(0, 50, 100, 0.4) 0%, transparent 50%),
            linear-gradient(180deg, #0a0a1a 0%, #0d1030 50%, #1a0a2e 100%)
          `,
        }}
      />

      {/* Floating orbs - large glowing spheres */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {orbs.map((orb, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: orb.width,
              height: orb.height,
              top: orb.top,
              left: orb.left,
              right: orb.right,
              bottom: orb.bottom,
              background: `radial-gradient(circle, ${orb.color} 0%, transparent 70%)`,
              filter: 'blur(30px)',
            }}
            animate={{
              x: ['0vw', '3vw', '-2vw', '2vw', '0vw'],
              y: ['0vh', '-3vh', '3vh', '1vh', '0vh'],
              scale: [1, 1.08, 0.92, 1.04, 1],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              delay: orb.delay,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* Main particles layer - dense stars and sparkles */}
      {init && (
        <Particles
          id="tsparticles-main"
          className="absolute inset-0"
          options={{
            fullScreen: false,
            fpsLimit: 60,
            particles: {
              color: { value: ['#00f2ff', '#ff00cc', '#ffffff', '#ffd700', '#ff6b6b', '#4ecdc4'] },
              move: {
                enable: true,
                speed: { min: 0.3, max: 1.5 },
                direction: 'none',
                random: true,
                straight: false,
                outModes: { default: 'out' },
              },
              number: {
                density: { enable: true },
                value: 100,
              },
              opacity: {
                value: { min: 0.2, max: 1 },
                animation: { enable: true, speed: 1, sync: false },
              },
              shape: { type: 'circle' },
              size: {
                value: { min: 1, max: 6 },
                animation: { enable: true, speed: 3, sync: false },
              },
              twinkle: {
                particles: {
                  enable: true,
                  frequency: 0.1,
                  opacity: 1,
                  color: { value: ['#ffffff', '#00f2ff', '#ff00cc', '#ffd700'] },
                },
              },
            },
            detectRetina: false,
          }}
        />
      )}

      {/* Rising particles from bottom */}
      {init && (
        <Particles
          id="tsparticles-rising"
          className="absolute inset-0"
          options={{
            fullScreen: false,
            fpsLimit: 60,
            particles: {
              color: { value: ['#00f2ff', '#ff00cc', '#ffd700'] },
              move: {
                enable: true,
                speed: { min: 2, max: 6 },
                direction: 'top',
                outModes: { default: 'out' },
              },
              number: { value: 30 },
              opacity: {
                value: { min: 0.3, max: 0.9 },
                animation: { enable: true, speed: 1.5 },
              },
              shape: { type: 'circle' },
              size: { value: { min: 3, max: 10 } },
            },
            emitters: {
              position: { x: 50, y: 105 },
              rate: { quantity: 8, delay: 0.15 },
              size: { width: 100, height: 0 },
            },
            detectRetina: false,
          }}
        />
      )}

      {/* Left side particles */}
      {init && (
        <Particles
          id="tsparticles-left"
          className="absolute inset-0"
          options={{
            fullScreen: false,
            fpsLimit: 60,
            particles: {
              color: { value: ['#00f2ff', '#4ecdc4', '#ffffff'] },
              move: {
                enable: true,
                speed: { min: 1, max: 4 },
                direction: 'bottom-right',
                outModes: { default: 'out' },
              },
              number: { value: 20 },
              opacity: { value: { min: 0.2, max: 0.7 } },
              shape: { type: 'circle' },
              size: { value: { min: 2, max: 7 } },
            },
            emitters: {
              position: { x: -2, y: 30 },
              rate: { quantity: 3, delay: 0.3 },
              size: { width: 0, height: 70 },
            },
            detectRetina: false,
          }}
        />
      )}

      {/* Right side particles */}
      {init && (
        <Particles
          id="tsparticles-right"
          className="absolute inset-0"
          options={{
            fullScreen: false,
            fpsLimit: 60,
            particles: {
              color: { value: ['#ff00cc', '#ff6b6b', '#ffffff'] },
              move: {
                enable: true,
                speed: { min: 1, max: 4 },
                direction: 'bottom-left',
                outModes: { default: 'out' },
              },
              number: { value: 50 },
              opacity: { value: { min: 0.2, max: 0.7 } },
              shape: { type: 'circle' },
              size: { value: { min: 2, max: 7 } },
            },
            emitters: {
              position: { x: 102, y: 30 },
              rate: { quantity: 3, delay: 0.3 },
              size: { width: 0, height: 70 },
            },
            detectRetina: false,
          }}
        />
      )}

      {/* Top sparkle rain */}
      {init && (
        <Particles
          id="tsparticles-top"
          className="absolute inset-0"
          options={{
            fullScreen: false,
            fpsLimit: 60,
            particles: {
              color: { value: ['#ffd700', '#ffffff', '#ff00cc', '#00f2ff'] },
              move: {
                enable: true,
                speed: { min: 0.8, max: 3 },
                direction: 'bottom',
                outModes: { default: 'out' },
              },
              number: { value: 30 },
              opacity: { 
                value: { min: 0.2, max: 0.8 },
                animation: { enable: true, speed: 2 }
              },
              shape: { type: 'star' },
              size: { value: { min: 3, max: 8 } },
              rotate: {
                value: { min: 0, max: 360 },
                animation: { enable: true, speed: 15 }
              }
            },
            emitters: {
              position: { x: 50, y: -3 },
              rate: { quantity: 5, delay: 0.2 },
              size: { width: 100, height: 0 },
            },
            detectRetina: false,
          }}
        />
      )}

      {/* Light beams from bottom */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {beams.map((beam, i) => (
          <motion.div
            key={i}
            className="absolute bottom-0"
            style={{
              left: beam.left,
              width: '6vw',
              height: '140%',
              background: `linear-gradient(to top, ${beam.color} 0%, transparent 50%)`,
              transformOrigin: 'bottom center',
              transform: `rotate(${beam.rotate}deg)`,
              filter: 'blur(20px)',
            }}
            animate={{
              opacity: [0.4, 1, 0.4],
              rotate: [beam.rotate, beam.rotate + 5, beam.rotate],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              delay: beam.delay,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* Corner glows */}
      <motion.div
        className="absolute top-0 left-0 pointer-events-none"
        style={{
          width: '25vw',
          height: '25vw',
          background: 'radial-gradient(circle at 0% 0%, rgba(0, 242, 255, 0.5) 0%, transparent 50%)',
        }}
        animate={{ opacity: [0.3, 0.7, 0.3], scale: [1, 1.15, 1] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute top-0 right-0 pointer-events-none"
        style={{
          width: '25vw',
          height: '25vw',
          background: 'radial-gradient(circle at 100% 0%, rgba(255, 0, 204, 0.5) 0%, transparent 50%)',
        }}
        animate={{ opacity: [0.3, 0.7, 0.3], scale: [1, 1.15, 1] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      />
      <motion.div
        className="absolute bottom-0 left-0 pointer-events-none"
        style={{
          width: '25vw',
          height: '25vw',
          background: 'radial-gradient(circle at 0% 100%, rgba(255, 215, 0, 0.4) 0%, transparent 50%)',
        }}
        animate={{ opacity: [0.3, 0.6, 0.3], scale: [1, 1.1, 1] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
      />
      <motion.div
        className="absolute bottom-0 right-0 pointer-events-none"
        style={{
          width: '25vw',
          height: '25vw',
          background: 'radial-gradient(circle at 100% 100%, rgba(78, 205, 196, 0.4) 0%, transparent 50%)',
        }}
        animate={{ opacity: [0.3, 0.6, 0.3], scale: [1, 1.1, 1] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
      />

      {/* Floating gems/stars */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {gems.map((gem, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              top: gem.top,
              left: gem.left,
              right: gem.right,
              color: gem.color,
              fontSize: gem.size,
              filter: `drop-shadow(0 0 15px ${gem.color})`,
            }}
            animate={{
              y: ['0vh', '-2vh', '1vh', '-1vh', '0vh'],
              rotate: [0, 15, -10, 8, 0],
              opacity: [0.4, 0.8, 0.5, 0.7, 0.4],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              delay: gem.delay,
              ease: 'easeInOut',
            }}
          >
            {gem.char}
          </motion.div>
        ))}
      </div>

      {/* Hexagon grid overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="hexagons" width="50" height="43.4" patternUnits="userSpaceOnUse" patternTransform="scale(2)">
              <polygon points="25,0 50,14.4 50,43.4 25,57.7 0,43.4 0,14.4" fill="none" stroke="#00f2ff" strokeWidth="0.5" opacity="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hexagons)" />
        </svg>
      </div>

      {/* Side glow strips */}
      <motion.div
        className="absolute top-0 bottom-0 left-0 pointer-events-none"
        style={{
          width: '18vw',
          background: 'linear-gradient(90deg, rgba(0, 242, 255, 0.2) 0%, transparent 100%)',
        }}
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute top-0 bottom-0 right-0 pointer-events-none"
        style={{
          width: '18vw',
          background: 'linear-gradient(-90deg, rgba(255, 0, 204, 0.2) 0%, transparent 100%)',
        }}
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
      />

      {/* Top glow */}
      <div 
        className="absolute top-0 left-0 right-0 pointer-events-none"
        style={{
          height: '35vh',
          background: 'radial-gradient(ellipse 100% 100% at 50% 0%, rgba(0, 100, 200, 0.35) 0%, transparent 60%)',
          filter: 'blur(25px)',
        }}
      />

      {/* Bottom glow - enhanced */}
      <div 
        className="absolute bottom-0 left-0 right-0 pointer-events-none"
        style={{
          height: '65vh',
          background: 'radial-gradient(ellipse 100% 100% at 50% 100%, rgba(255, 0, 204, 0.4) 0%, rgba(0, 242, 255, 0.25) 30%, transparent 60%)',
          filter: 'blur(50px)',
        }}
      />

      {/* Content layer */}
      <div className="relative z-10 w-full h-full">
        {children}
      </div>
    </div>
  );
}
