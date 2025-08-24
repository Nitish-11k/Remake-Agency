import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FiPlay, FiStar } from 'react-icons/fi';

const HeroSection = styled.section`
  min-height: 100vh;
  background: ${({ theme }) => theme.colors.background};
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  padding-top: 120px;
  scroll-margin-top: 80px;
`;

const BackgroundAnimation = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
  z-index: 1;
`;

const FloatingShape = styled(motion.div)<{ 
  size: string; 
  color: string; 
  top: string; 
  left?: string; 
  right?: string;
  delay: number;
  duration: number;
}>`
  position: absolute;
  width: ${({ size }) => size};
  height: ${({ size }) => size};
  background: ${({ color }) => color};
  border-radius: 50%;
  opacity: 0.08;
  filter: blur(2px);
  top: ${({ top }) => top};
  left: ${({ left }) => left};
  right: ${({ right }) => right};
  animation: float ${({ duration }) => duration}s ease-in-out infinite;
  animation-delay: ${({ delay }) => delay}s;

  @keyframes float {
    0%, 100% { 
      transform: translateY(0px) rotate(0deg) scale(1); 
      opacity: 0.08;
    }
    50% { 
      transform: translateY(-15px) rotate(90deg) scale(1.05); 
      opacity: 0.12;
    }
  }
`;

const GradientOrb = styled(motion.div)<{ 
  size: string; 
  top: string; 
  right?: string; 
  left?: string;
  delay: number;
}>`
  position: absolute;
  width: ${({ size }) => size};
  height: ${({ size }) => size};
  background: radial-gradient(circle, rgba(99, 102, 241, 0.08) 0%, rgba(139, 92, 246, 0.04) 100%);
  border-radius: 50%;
  top: ${({ top }) => top};
  right: ${({ right }) => right};
  left: ${({ left }) => left};
  filter: blur(3px);
  animation: pulse ${({ delay }) => delay}s ease-in-out infinite;
  animation-delay: ${({ delay }) => delay}s;

  @keyframes pulse {
    0%, 100% { 
      transform: scale(1); 
      opacity: 0.08; 
    }
    50% { 
      transform: scale(1.15); 
      opacity: 0.15; 
    }
  }
`;

const WaveBackground = styled.div`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 200px;
  background: linear-gradient(45deg, 
    ${({ theme }) => theme.colors.primary}08, 
    ${({ theme }) => theme.colors.secondary}08);
  clip-path: polygon(0 100%, 100% 100%, 100% 0, 0 50%);
  z-index: 1;
  animation: waveFloat 12s ease-in-out infinite;

  @keyframes waveFloat {
    0%, 100% { 
      transform: translateY(0px) scaleY(1); 
      opacity: 0.8;
    }
    50% { 
      transform: translateY(-10px) scaleY(1.05); 
      opacity: 1;
    }
  }
`;

const ThunderstormWave = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
  z-index: 1;
  overflow: hidden;

  .lightning-bolt {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    opacity: 0;
    animation: lightningFlash 6s ease-in-out infinite;
  }

  .lightning-bolt::before {
    content: '';
    position: absolute;
    top: -50%;
    left: 20%;
    width: 100%;
    height: 200%;
    background: 
      radial-gradient(ellipse 200px 800px at 50% 30%, rgba(99, 102, 241, 0.3) 0%, transparent 50%),
      radial-gradient(ellipse 150px 600px at 50% 70%, rgba(139, 92, 246, 0.25) 0%, transparent 50%),
      radial-gradient(ellipse 100px 400px at 50% 50%, rgba(236, 72, 153, 0.2) 0%, transparent 50%);
    clip-path: polygon(
      20% 0%, 15% 15%, 25% 25%, 20% 35%, 30% 45%, 25% 55%, 35% 65%, 30% 75%, 40% 85%, 35% 95%,
      80% 100%, 75% 85%, 85% 75%, 80% 65%, 90% 55%, 85% 45%, 95% 35%, 90% 25%, 100% 15%, 95% 5%
    );
    animation: lightningSpreadDown 6s ease-in-out infinite;
    filter: blur(3px);
  }

  .lightning-bolt::after {
    content: '';
    position: absolute;
    top: -50%;
    left: 60%;
    width: 100%;
    height: 200%;
    background: 
      radial-gradient(ellipse 150px 600px at 50% 40%, rgba(59, 130, 246, 0.25) 0%, transparent 50%),
      radial-gradient(ellipse 120px 500px at 50% 60%, rgba(99, 102, 241, 0.2) 0%, transparent 50%),
      radial-gradient(ellipse 80px 300px at 50% 80%, rgba(139, 92, 246, 0.15) 0%, transparent 50%);
    clip-path: polygon(
      40% 0%, 35% 20%, 45% 30%, 40% 40%, 50% 50%, 45% 60%, 55% 70%, 50% 80%, 60% 90%, 55% 100%,
      60% 100%, 55% 80%, 65% 70%, 60% 60%, 70% 50%, 65% 40%, 75% 30%, 70% 20%, 80% 10%, 75% 0%
    );
    animation: lightningSpreadDown 6s ease-in-out infinite 1s;
    filter: blur(4px);
  }

  .lightning-branch-1 {
    position: absolute;
    top: -30%;
    left: 15%;
    width: 60%;
    height: 160%;
    background: 
      radial-gradient(ellipse 100px 400px at 50% 25%, rgba(99, 102, 241, 0.2) 0%, transparent 50%),
      radial-gradient(ellipse 80px 300px at 50% 75%, rgba(139, 92, 246, 0.15) 0%, transparent 50%);
    clip-path: polygon(
      30% 0%, 25% 25%, 35% 35%, 30% 45%, 40% 55%, 35% 65%, 45% 75%, 40% 85%, 50% 95%, 45% 100%,
      70% 100%, 65% 75%, 75% 65%, 70% 55%, 80% 45%, 75% 35%, 85% 25%, 80% 15%, 90% 5%, 85% 0%
    );
    animation: lightningBranchDown 5s ease-in-out infinite 1.5s;
    filter: blur(5px);
  }

  .lightning-branch-2 {
    position: absolute;
    top: -40%;
    left: 65%;
    width: 50%;
    height: 180%;
    background: 
      radial-gradient(ellipse 120px 500px at 50% 35%, rgba(236, 72, 153, 0.15) 0%, transparent 50%),
      radial-gradient(ellipse 100px 400px at 50% 65%, rgba(59, 130, 246, 0.2) 0%, transparent 50%);
    clip-path: polygon(
      20% 0%, 15% 20%, 25% 30%, 20% 40%, 30% 50%, 25% 60%, 35% 70%, 30% 80%, 40% 90%, 35% 100%,
      80% 100%, 75% 80%, 85% 70%, 80% 60%, 90% 50%, 85% 40%, 95% 30%, 90% 20%, 100% 10%, 95% 0%
    );
    animation: lightningBranchDown 6s ease-in-out infinite 2.5s;
    filter: blur(6px);
  }

  .cloud-spread {
    position: absolute;
    top: -20%;
    left: 25%;
    width: 70%;
    height: 140%;
    background: 
      radial-gradient(ellipse 200px 600px at 50% 30%, rgba(99, 102, 241, 0.08) 0%, transparent 60%),
      radial-gradient(ellipse 150px 500px at 50% 70%, rgba(139, 92, 246, 0.06) 0%, transparent 60%);
    border-radius: 50%;
    filter: blur(25px);
    animation: cloudSpreadDown 7s ease-in-out infinite;
  }

  @keyframes lightningFlash {
    0%, 90%, 100% {
      opacity: 0;
    }
    10%, 85% {
      opacity: 0.4;
    }
  }

  @keyframes lightningSpreadDown {
    0% {
      transform: translateY(-100%) scale(0.3);
      opacity: 0;
    }
    25% {
      transform: translateY(-50%) scale(0.6);
      opacity: 0.3;
    }
    50% {
      transform: translateY(0%) scale(1);
      opacity: 0.5;
    }
    75% {
      transform: translateY(50%) scale(0.6);
      opacity: 0.3;
    }
    100% {
      transform: translateY(100%) scale(0.3);
      opacity: 0;
    }
  }

  @keyframes lightningBranchDown {
    0% {
      transform: translateY(-100%) scale(0.2);
      opacity: 0;
    }
    30% {
      transform: translateY(-25%) scale(0.5);
      opacity: 0.2;
    }
    50% {
      transform: translateY(0%) scale(1);
      opacity: 0.3;
    }
    70% {
      transform: translateY(25%) scale(0.5);
      opacity: 0.2;
    }
    100% {
      transform: translateY(100%) scale(0.2);
      opacity: 0;
    }
  }

  @keyframes cloudSpreadDown {
    0% {
      transform: translateY(-100%) scale(0.1);
      opacity: 0;
    }
    40% {
      transform: translateY(-30%) scale(0.5);
      opacity: 0.15;
    }
    70% {
      transform: translateY(0%) scale(1);
      opacity: 0.25;
    }
    100% {
      transform: translateY(100%) scale(0.1);
      opacity: 0;
    }
  }
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  width: 100%;
  position: relative;
  z-index: 2;
`;

const HeroGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 5rem;
  align-items: center;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 3rem;
    text-align: center;
  }
`;

const HeroContent = styled.div`
  padding: 2rem 0;
`;

const PremiumBanner = styled(motion.div)`
  background: linear-gradient(135deg, #8b5cf6, #ec4899);
  color: white;
  padding: 0.5rem 1.5rem;
  border-radius: 25px;
  font-size: 0.9rem;
  font-weight: 600;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  margin-bottom: 2rem;
  display: inline-block;
  box-shadow: 0 4px 15px rgba(139, 92, 246, 0.3);
`;

const MainTitle = styled(motion.h1)`
  font-size: clamp(2.5rem, 6vw, 4rem);
  font-weight: 900;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 1.5rem;
  line-height: 1.2;
  letter-spacing: -0.02em;
  
  br {
    display: block;
    margin: 0.3rem 0;
  }
  
  .gradient-text {
    background: linear-gradient(135deg, #8b5cf6, #ec4899);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
`;

const Subtitle = styled(motion.p)`
  font-size: 1.25rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-bottom: 3rem;
  line-height: 1.7;
  max-width: 500px;
  font-weight: 500;
  letter-spacing: 0.01em;
`;

const CTAButtons = styled(motion.div)`
  display: flex;
  gap: 1.5rem;
  margin-bottom: 3rem;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    justify-content: center;
  }
`;

const PrimaryButton = styled(motion.button)`
  background: linear-gradient(135deg, #8b5cf6, #ec4899);
  color: white;
  border: none;
  padding: 1rem 2rem;
  border-radius: 50px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(139, 92, 246, 0.3);

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(139, 92, 246, 0.4);
  }
`;

const SecondaryButton = styled(motion.button)`
  background: transparent;
  color: ${({ theme }) => theme.colors.text};
  border: none;
  padding: 1rem 2rem;
  font-size: 1.1rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  text-decoration: underline;
  text-underline-offset: 4px;
  text-decoration-color: transparent;

  &:hover {
    color: ${({ theme }) => theme.colors.primary};
    text-decoration-color: ${({ theme }) => theme.colors.primary};
  }
`;

const ReviewsSection = styled(motion.div)`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 3rem;
  padding: 1.5rem 2rem;
  background: ${({ theme }) => theme.colors.surface};
  border-radius: 20px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  box-shadow: ${({ theme }) => theme.shadows.small};
  max-width: fit-content;
  backdrop-filter: blur(10px);
`;

const StarRating = styled.div`
  display: flex;
  gap: 0.2rem;
  color: #fbbf24;
`;

const ReviewsText = styled.span`
  color: ${({ theme }) => theme.colors.textSecondary};
  font-weight: 600;
  font-size: 1rem;
`;

const VideoSection = styled.div`
  text-align: center;
  position: relative;
  padding: 2rem 0;
`;

const VideoPlaceholder = styled.div`
  background: ${({ theme }) => theme.gradients.primary};
  border-radius: 30px;
  padding: 4rem 2.5rem;
  color: white;
  margin-bottom: 2rem;
  box-shadow: ${({ theme }) => theme.shadows.large};
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(45deg, transparent 30%, rgba(255, 255, 255, 0.1) 50%, transparent 70%);
    transform: translateX(-100%);
    transition: transform 0.6s ease;
  }

  &:hover::before {
    transform: translateX(100%);
  }
`;

const VideoTitle = styled.h3`
  font-size: 1.6rem;
  margin-bottom: 1.5rem;
  font-weight: 700;
  color: white;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.4), 0 4px 12px rgba(0, 0, 0, 0.3);
  letter-spacing: 0.01em;
  position: relative;
  z-index: 2;
`;

const VideoDescription = styled.p`
  font-size: 1.1rem;
  margin-bottom: 2.5rem;
  color: white;
  line-height: 1.6;
  font-weight: 600;
  text-shadow: 0 2px 6px rgba(0, 0, 0, 0.4), 0 3px 10px rgba(0, 0, 0, 0.3);
  position: relative;
  z-index: 2;
  opacity: 1;
`;

const PlayButton = styled(motion.button)`
  width: 90px;
  height: 90px;
  background: rgba(255, 255, 255, 0.25);
  border: 3px solid rgba(255, 255, 255, 0.8);
  border-radius: 50%;
  color: white;
  font-size: 2.2rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
  position: relative;
  z-index: 2;

  &:hover {
    background: rgba(255, 255, 255, 0.4);
    transform: scale(1.1);
    box-shadow: 0 12px 35px rgba(0, 0, 0, 0.4);
    border-color: rgba(255, 255, 255, 1);
  }
`;

const StatsSection = styled(motion.div)`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: clamp(1.5rem, 4vw, 2rem);
  margin-top: 4rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: clamp(1.2rem, 3vw, 1.5rem);
    margin-top: 3rem;
  }
  
  @media (max-width: 480px) {
    gap: clamp(1rem, 2.5vw, 1.2rem);
    margin-top: 2.5rem;
  }
`;

const StatCard = styled(motion.div)`
  text-align: center;
  padding: clamp(1.5rem, 4vw, 2rem);
  background: ${({ theme }) => theme.colors.surface};
  border-radius: 25px;
  box-shadow: ${({ theme }) => theme.shadows.small};
  border: 1px solid ${({ theme }) => theme.colors.border};
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: ${({ theme }) => theme.gradients.accent};
    transform: scaleX(0);
    transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  }

  &:hover::before {
    transform: scaleX(1);
  }

  &:hover {
    transform: translateY(-5px);
    box-shadow: ${({ theme }) => theme.shadows.medium};
  }
  
  @media (max-width: 768px) {
    padding: clamp(1.2rem, 3vw, 1.5rem);
    border-radius: 20px;
  }
  
  @media (max-width: 480px) {
    padding: clamp(1rem, 2.5vw, 1.2rem);
    border-radius: 18px;
  }
`;

const StatNumber = styled.div`
  font-size: clamp(2rem, 5vw, 2.8rem);
  font-weight: 900;
  color: ${({ theme }) => theme.colors.primary};
  margin-bottom: 0.8rem;
  text-shadow: 0 2px 4px rgba(20, 50, 130, 0.1);
  
  @media (max-width: 768px) {
    font-size: clamp(1.8rem, 4vw, 2.2rem);
    margin-bottom: 0.6rem;
  }
  
  @media (max-width: 480px) {
    font-size: clamp(1.5rem, 3.5vw, 1.8rem);
    margin-bottom: 0.5rem;
  }
`;

const StatLabel = styled.div`
  font-size: clamp(0.8rem, 2vw, 0.9rem);
  color: ${({ theme }) => theme.colors.textSecondary};
  text-transform: uppercase;
  letter-spacing: 1.5px;
  font-weight: 600;
  
  @media (max-width: 768px) {
    font-size: clamp(0.7rem, 1.8vw, 0.8rem);
    letter-spacing: 1px;
  }
  
  @media (max-width: 480px) {
    font-size: clamp(0.6rem, 1.5vw, 0.7rem);
    letter-spacing: 0.8px;
  }
`;

const KevaText = styled(motion.h2)`
  font-family: 'Great Vibes', cursive;
  font-size: 4.5rem;
  font-weight: 600;
  background: linear-gradient(135deg, #8b5cf6, #ec4899);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  line-height: 1.2;
  margin: 0 0 2rem 0;
  text-align: center;
  text-shadow: 0 4px 8px rgba(139, 92, 246, 0.3);
`;

const RhymeBox = styled(motion.div)`
  background: white;
  border: none;
  border-radius: 15px;
  padding: 2.5rem;
  margin-bottom: 2rem;
  text-align: center;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
  position: relative;
  overflow: visible;
  max-width: 500px;
  margin-left: auto;
  margin-right: auto;
`;

const RhymeText = styled.p`
  font-family: 'Great Vibes', cursive;
  font-size: 2rem;
  font-weight: 500;
  color: #4a5568;
  line-height: 1.6;
  margin: 0;
  white-space: pre-line;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
`;

const Hero = () => {
  return (
    <HeroSection id="home">
      <BackgroundAnimation>
        <FloatingShape
          size="60px"
          color="#6366f1"
          top="20%"
          left="10%"
          delay={0}
          duration={8}
        />
        <FloatingShape
          size="40px"
          color="#8b5cf6"
          top="60%"
          left="5%"
          delay={3}
          duration={10}
        />
        <FloatingShape
          size="80px"
          color="#06b6d4"
          top="30%"
          right="15%"
          delay={1.5}
          duration={9}
        />
        <GradientOrb
          size="200px"
          top="10%"
          right="5%"
          delay={0}
        />
        <GradientOrb
          size="150px"
          top="70%"
          left="20%"
          delay={4}
        />
        <WaveBackground />
        <ThunderstormWave>
          <div className="lightning-bolt"></div>
          <div className="lightning-branch-1"></div>
          <div className="lightning-branch-2"></div>
          <div className="cloud-spread"></div>
        </ThunderstormWave>
      </BackgroundAnimation>

      <Container>
        <HeroGrid>
          <HeroContent>
            <PremiumBanner
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ 
                duration: 1.2, 
                delay: 0.1,
                ease: "easeOut"
              }}
            >
              New Premium Solutions
            </PremiumBanner>



            <MainTitle
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ 
                duration: 1.2, 
                ease: "easeOut"
              }}
            >
              Intelligent Software<br />
              for<br />
              <span className="gradient-text">Modern Businesses.</span>
            </MainTitle>
            
            <Subtitle
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ 
                duration: 1.2, 
                delay: 0.2,
                ease: "easeOut"
              }}
            >
              KEVA brings AI automation to your fingertips & streamline tasks.
            </Subtitle>
            
            <CTAButtons
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ 
                duration: 1.2, 
                delay: 0.4,
                ease: "easeOut"
              }}
            >
              <PrimaryButton
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              >
                Get in touch →
              </PrimaryButton>
              
              <SecondaryButton
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              >
                View services
              </SecondaryButton>
            </CTAButtons>
            
            <ReviewsSection
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ 
                duration: 1.2, 
                delay: 0.6,
                ease: "easeOut" 
              }}
            >
              <StarRating>
                {[...Array(5)].map((_, i) => (
                  <FiStar key={i} size={20} fill="#fbbf24" />
                ))}
              </StarRating>
              <ReviewsText>2.7k Positive Reviews</ReviewsText>
            </ReviewsSection>
            
            <StatsSection
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ 
                duration: 1.2, 
                delay: 0.8,
                ease: "easeOut" 
              }}
            >
              <StatCard
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              >
                <StatNumber>5+</StatNumber>
                <StatLabel>Years Experience</StatLabel>
              </StatCard>
              <StatCard
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              >
                <StatNumber>100+</StatNumber>
                <StatLabel>Happy Clients</StatLabel>
              </StatCard>
              <StatCard
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              >
                <StatNumber>500+</StatNumber>
                <StatLabel>Projects Completed</StatLabel>
              </StatCard>
            </StatsSection>
          </HeroContent>
          
          <VideoSection>
            <KevaText
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ 
                duration: 1.2, 
                delay: 0.3,
                ease: "easeOut"
              }}
            >
              KEVA
            </KevaText>
            
            <RhymeBox
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ 
                duration: 1.2, 
                delay: 0.4,
                ease: "easeOut"
              }}
            >
              <RhymeText>
                {"Not just a service, but a trusted\nfriend — with Keva your growth\nwon't end."}
              </RhymeText>
            </RhymeBox>
            
            <VideoPlaceholder>
              <VideoTitle>Watch Our Video Reviews</VideoTitle>
              <VideoDescription>
                See how businesses achieve success with Keva's digital solutions
              </VideoDescription>
              <PlayButton
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              >
                <FiPlay />
              </PlayButton>
            </VideoPlaceholder>
          </VideoSection>
        </HeroGrid>
      </Container>
    </HeroSection>
  );
};

export default Hero;
