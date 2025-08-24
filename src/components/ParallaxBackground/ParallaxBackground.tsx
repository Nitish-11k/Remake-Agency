import React, { useEffect, useRef } from 'react';
import styled, { keyframes } from 'styled-components';
import { useTheme } from '../../hooks/useTheme';

const float = keyframes`
  0%, 100% { 
    transform: translateY(0px) rotate(0deg); 
  }
  33% { 
    transform: translateY(-20px) rotate(1deg); 
  }
  66% { 
    transform: translateY(10px) rotate(-1deg); 
  }
`;

const ParallaxContainer = styled.div<{ isVisible: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: -1;
  opacity: ${({ isVisible }) => (isVisible ? 0.12 : 0)};
  transition: opacity 0.8s ease;
  pointer-events: none;
  overflow: hidden;
`;

const ParallaxLayer = styled.div<{ speed: number; top: string; left: string }>`
  position: absolute;
  top: ${({ top }) => top};
  left: ${({ left }) => left};
  width: 350px;
  height: 250px;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  transform: translateZ(0);
  will-change: transform;
  border-radius: 15px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
`;

// Business Discussion Images
const BusinessMeeting = styled(ParallaxLayer)`
  background-image: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 350 250"><defs><linearGradient id="bg1" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:%23f8fafc;stop-opacity:1" /><stop offset="100%" style="stop-color:%23e2e8f0;stop-opacity:1" /></linearGradient><linearGradient id="person1" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:%23143282;stop-opacity:1" /><stop offset="100%" style="stop-color:%230060cc;stop-opacity:1" /></linearGradient><linearGradient id="person2" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:%23a3b4a2;stop-opacity:1" /><stop offset="100%" style="stop-color:%23386641;stop-opacity:1" /></linearGradient></defs><rect width="350" height="250" fill="url(%23bg1)" rx="15"/><rect x="50" y="40" width="250" height="160" fill="%23ffffff" rx="10" stroke="%23e2e8f0" stroke-width="2"/><circle cx="120" cy="80" r="25" fill="url(%23person1)"/><rect x="105" y="110" width="30" height="40" fill="url(%23person1)" rx="15"/><circle cx="230" cy="80" r="25" fill="url(%23person2)"/><rect x="215" y="110" width="30" height="40" fill="url(%23person2)" rx="15"/><rect x="80" y="160" width="190" height="20" fill="%23f1f5f9" rx="10"/><rect x="80" y="160" width="120" height="20" fill="%230060cc" rx="10"/><text x="175" y="175" text-anchor="middle" fill="%234a5568" font-size="12" font-family="Arial">Business Discussion</text></svg>');
  animation: float 20s ease-in-out infinite;
`;

const TeamCollaboration = styled(ParallaxLayer)`
  background-image: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 350 250"><defs><linearGradient id="bg2" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:%23f1f5f9;stop-opacity:1" /><stop offset="100%" style="stop-color:%23e2e8f0;stop-opacity:1" /></linearGradient><linearGradient id="person3" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:%23d69e2e;stop-opacity:1" /><stop offset="100%" style="stop-color:%23b45309;stop-opacity:1" /></linearGradient></defs><rect width="350" height="250" fill="url(%23bg2)" rx="15"/><circle cx="175" cy="70" r="30" fill="url(%23person3)"/><rect x="160" y="105" width="30" height="50" fill="url(%23person3)" rx="15"/><rect x="50" y="120" width="250" height="100" fill="%23ffffff" rx="10" stroke="%23e2e8f0" stroke-width="2"/><rect x="70" y="140" width="40" height="60" fill="%23143282" rx="8"/><rect x="130" y="140" width="40" height="60" fill="%230060cc" rx="8"/><rect x="190" y="140" width="40" height="60" fill="%23a3b4a2" rx="8"/><rect x="250" y="140" width="40" height="60" fill="%23386641" rx="8"/><text x="175" y="210" text-anchor="middle" fill="%234a5568" font-size="12" font-family="Arial">Team Collaboration</text></svg>');
  animation: float 25s ease-in-out infinite reverse;
`;

// Stock Growth and Financial Images
const StockGraph = styled(ParallaxLayer)`
  background-image: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 350 250"><defs><linearGradient id="bg3" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:%23f8fafc;stop-opacity:1" /><stop offset="100%" style="stop-color:%23e2e8f0;stop-opacity:1" /></linearGradient><linearGradient id="line1" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" style="stop-color:%23143282;stop-opacity:1" /><stop offset="100%" style="stop-color:%230060cc;stop-opacity:1" /></linearGradient></defs><rect width="350" height="250" fill="url(%23bg3)" rx="15"/><rect x="30" y="30" width="290" height="180" fill="%23ffffff" rx="10" stroke="%23e2e8f0" stroke-width="2"/><polyline points="40,180 80,150 120,160 160,130 200,110 240,90 280,70 300,60" stroke="url(%23line1)" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="300" cy="60" r="6" fill="%230060cc"/><circle cx="280" cy="70" r="4" fill="%23143282"/><circle cx="240" cy="90" r="4" fill="%23143282"/><circle cx="200" cy="110" r="4" fill="%23143282"/><circle cx="160" cy="130" r="4" fill="%23143282"/><circle cx="120" cy="160" r="4" fill="%23143282"/><circle cx="80" cy="150" r="4" fill="%23143282"/><circle cx="40" cy="180" r="4" fill="%23143282"/><text x="175" y="230" text-anchor="middle" fill="%234a5568" font-size="12" font-family="Arial">Stock Growth</text></svg>');
  animation: float 22s ease-in-out infinite;
`;

const GrowthChart = styled(ParallaxLayer)`
  background-image: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 350 250"><defs><linearGradient id="bg4" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:%23f1f5f9;stop-opacity:1" /><stop offset="100%" style="stop-color:%23e2e8f0;stop-opacity:1" /></linearGradient><linearGradient id="bar1" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" style="stop-color:%23143282;stop-opacity:1" /><stop offset="100%" style="stop-color:%230060cc;stop-opacity:1" /></linearGradient><linearGradient id="bar2" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" style="stop-color:%230060cc;stop-opacity:1" /><stop offset="100%" style="stop-color:%23a3b4a2;stop-opacity:1" /></linearGradient><linearGradient id="bar3" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" style="stop-color:%23a3b4a2;stop-opacity:1" /><stop offset="100%" style="stop-color:%23386641;stop-opacity:1" /></linearGradient></defs><rect width="350" height="250" fill="url(%23bg4)" rx="15"/><rect x="40" y="40" width="270" height="160" fill="%23ffffff" rx="10" stroke="%23e2e8f0" stroke-width="2"/><rect x="70" y="140" width="40" height="80" fill="url(%23bar1)" rx="5"/><rect x="130" y="120" width="40" height="100" fill="url(%23bar2)" rx="5"/><rect x="190" y="100" width="40" height="120" fill="url(%23bar3)" rx="5"/><rect x="250" y="80" width="40" height="140" fill="%23386641" rx="5"/><text x="70" y="190" text-anchor="middle" fill="%234a5568" font-size="10" font-family="Arial">Q1</text><text x="130" y="190" text-anchor="middle" fill="%234a5568" font-size="10" font-family="Arial">Q2</text><text x="190" y="190" text-anchor="middle" fill="%234a5568" font-size="10" font-family="Arial">Q3</text><text x="250" y="190" text-anchor="middle" fill="%234a5568" font-size="10" font-family="Arial">Q4</text><text x="175" y="210" text-anchor="middle" fill="%234a5568" font-size="12" font-family="Arial">Quarterly Growth</text></svg>');
  animation: float 18s ease-in-out infinite reverse;
`;

const FinancialDashboard = styled(ParallaxLayer)`
  background-image: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 350 250"><defs><linearGradient id="bg5" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:%23f8fafc;stop-opacity:1" /><stop offset="100%" style="stop-color:%23e2e8f0;stop-opacity:1" /></linearGradient></defs><rect width="350" height="250" fill="url(%23bg5)" rx="15"/><rect x="40" y="40" width="270" height="160" fill="%23ffffff" rx="10" stroke="%23e2e8f0" stroke-width="2"/><circle cx="120" cy="100" r="35" fill="none" stroke="%23143282" stroke-width="8" stroke-dasharray="60 20"/><text x="120" y="105" text-anchor="middle" fill="%23143282" font-size="14" font-family="Arial" font-weight="bold">75%</text><rect x="180" y="80" width="80" height="40" fill="%230060cc" rx="5"/><text x="220" y="100" text-anchor="middle" fill="white" font-size="12" font-family="Arial">Revenue</text><rect x="180" y="130" width="80" height="40" fill="%23a3b4a2" rx="5"/><text x="220" y="150" text-anchor="middle" fill="white" font-size="12" font-family="Arial">Profit</text><text x="175" y="210" text-anchor="middle" fill="%234a5568" font-size="12" font-family="Arial">Financial Dashboard</text></svg>');
  animation: float 24s ease-in-out infinite;
`;

const StrategyMeeting = styled(ParallaxLayer)`
  background-image: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 350 250"><defs><linearGradient id="bg6" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:%23f1f5f9;stop-opacity:1" /><stop offset="100%" style="stop-color:%23e2e8f0;stop-opacity:1" /></linearGradient></defs><rect width="350" height="250" fill="url(%23bg6)" rx="15"/><rect x="50" y="40" width="250" height="160" fill="%23ffffff" rx="10" stroke="%23e2e8f0" stroke-width="2"/><circle cx="120" cy="80" r="20" fill="%23143282"/><circle cx="230" cy="80" r="20" fill="%230060cc"/><circle cx="175" cy="120" r="20" fill="%23a3b4a2"/><rect x="80" y="140" width="190" height="30" fill="%23f1f5f9" rx="15"/><rect x="80" y="140" width="120" height="30" fill="%23143282" rx="15"/><text x="175" y="160" text-anchor="middle" fill="%234a5568" font-size="12" font-family="Arial">Strategy Planning</text><text x="175" y="210" text-anchor="middle" fill="%234a5568" font-size="12" font-family="Arial">Strategic Meeting</text></svg>');
  animation: float 26s ease-in-out infinite;
`;

const ParallaxBackground: React.FC = () => {
  const { currentTheme } = useTheme();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      
      const scrolled = window.pageYOffset;
      const layers = containerRef.current.querySelectorAll('[data-speed]');
      
      layers.forEach((layer) => {
        const speed = parseFloat((layer as HTMLElement).dataset.speed || '0');
        const yPos = -(scrolled * speed);
        const xPos = Math.sin(scrolled * 0.001) * 20; // Subtle horizontal movement
        (layer as HTMLElement).style.transform = `translate(${xPos}px, ${yPos}px)`;
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Only show parallax background in light theme
  if (currentTheme !== 'light') {
    return null;
  }

  return (
    <ParallaxContainer ref={containerRef} isVisible={true}>
      <BusinessMeeting 
        speed={0.08} 
        top="8%" 
        left="3%" 
        data-speed="0.08"
      />
      <StockGraph 
        speed={0.12} 
        top="15%" 
        left="75%" 
        data-speed="0.12"
      />
      <TeamCollaboration 
        speed={0.06} 
        top="45%" 
        left="8%" 
        data-speed="0.06"
      />
      <GrowthChart 
        speed={0.10} 
        top="55%" 
        left="70%" 
        data-speed="0.10"
      />
      <FinancialDashboard 
        speed={0.14} 
        top="75%" 
        left="15%" 
        data-speed="0.14"
      />
      <StrategyMeeting 
        speed={0.09} 
        top="80%" 
        left="75%" 
        data-speed="0.09"
      />
    </ParallaxContainer>
  );
};

export default ParallaxBackground;

