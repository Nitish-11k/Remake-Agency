import React from 'react';
import styled from 'styled-components';

const LogoSVG = styled.svg`
  height: 40px;
  width: auto;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    transform: scale(1.05);
  }
`;

const LogoText = styled.text`
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  font-weight: 700;
  font-size: 20px;
  fill: #00D4FF; /* Bright cyan color to match the header */
  letter-spacing: 0.3px;
`;

const Logo: React.FC<{ onClick?: () => void }> = ({ onClick }) => {
  return (
    <LogoSVG 
      viewBox="0 0 110 40" 
      onClick={onClick}
      style={{ cursor: onClick ? 'pointer' : 'default' }}
    >
      {/* Stylized K - Vertical stem with rounded edges */}
      <rect x="8" y="5" width="4" height="30" fill="#00D4FF" rx="1"/>
      
      {/* Upper diagonal stroke of K - straight with slight curve */}
      <path
        d="M12 5 Q16 10 20 8 Q24 6 28 6 L28 9 Q24 11 20 13 Q16 15 12 22"
        fill="none"
        stroke="#00D4FF"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      
      {/* Lower diagonal stroke of K - distinctive curved arc */}
      <path
        d="M12 22 Q16 28 20 26 Q24 24 28 24 L28 27 Q24 29 20 27 Q16 25 12 18"
        fill="none"
        stroke="#00D4FF"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      
      {/* Additional arc detail for the distinctive curved effect */}
      <path
        d="M12 18 Q16 24 20 22 Q24 20 28 20"
        fill="none"
        stroke="#00D4FF"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.8"
      />
      
      {/* KEVA text */}
      <LogoText x="38" y="27">KEVA</LogoText>
    </LogoSVG>
  );
};

export default Logo;
