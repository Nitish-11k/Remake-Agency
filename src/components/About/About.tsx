import React, { useEffect, useRef } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FiTarget, FiZap, FiBarChart } from 'react-icons/fi';
import { useTheme } from '../../hooks/useTheme';

const AboutSection = styled.section`
  padding: 5rem 0;
  background: ${({ theme }) => theme.colors.surface};
  position: relative;
  overflow: hidden;
`;

const BackgroundImage = styled.div<{ $isLightTheme: boolean }>`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-image: ${({ $isLightTheme }) => 
    $isLightTheme 
      ? 'url("https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2")'
      : 'url("https://images.pexels.com/photos/3183153/pexels-photo-3183153.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2")'
  };
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  opacity: ${({ $isLightTheme }) => $isLightTheme ? 0.6 : 0.4};
  transition: opacity 0.8s ease;
  z-index: 1;
  
  /* Very visible fallback for testing */
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: ${({ $isLightTheme }) => 
      $isLightTheme 
        ? 'linear-gradient(45deg, #ff0000 0%, #00ff00 50%, #0000ff 100%)'
        : 'linear-gradient(45deg, #2c3e50 0%, #34495e 50%, #7f8c8d 100%)'
    };
    opacity: ${({ $isLightTheme }) => $isLightTheme ? 0.2 : 0.3};
    z-index: -1;
  }
`;

// Alternative image component as fallback
const BackgroundImageAlt = styled.img<{ $isLightTheme: boolean }>`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: ${({ $isLightTheme }) => $isLightTheme ? 0.6 : 0.4};
  transition: opacity 0.8s ease;
  z-index: 1;
  pointer-events: none;
`;

// Test div to verify styling is working
const TestBackground = styled.div<{ $isLightTheme: boolean }>`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: ${({ $isLightTheme }) => 
    $isLightTheme 
      ? 'linear-gradient(45deg, #ff6b6b, #4ecdc4, #45b7d1)'
      : 'linear-gradient(45deg, #2c3e50, #34495e, #7f8c8d)'
  };
  opacity: ${({ $isLightTheme }) => $isLightTheme ? 0.3 : 0.4};
  z-index: 0;
  transition: opacity 0.8s ease;
`;

const ParallaxOverlay = styled.div<{ $isLightTheme: boolean }>`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: ${({ theme, $isLightTheme }) => 
    $isLightTheme 
      ? `linear-gradient(135deg, ${theme.colors.surface}80 0%, ${theme.colors.background}80 100%)`
      : `linear-gradient(135deg, ${theme.colors.background}60 0%, ${theme.colors.surface}60 100%)`
  };
  z-index: 2;
  transition: all 0.8s ease;
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  position: relative;
  z-index: 3;
`;

const SectionHeader = styled.div`
  text-align: center;
  margin-bottom: 4rem;
`;

const SectionTitle = styled.h2`
  font-size: clamp(2.5rem, 5vw, 3.5rem);
  margin-bottom: 1rem;
  color: ${({ theme }) => theme.colors.text};
  font-weight: 800;
  text-shadow: 0 2px 4px rgba(20, 50, 130, 0.1);
`;

const SectionSubtitle = styled.p`
  font-size: 1.2rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  max-width: 700px;
  margin: 0 auto;
  line-height: 1.6;
  font-weight: 500;
`;

const AboutGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
  margin-top: 3rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

const AboutContent = styled.div``;

const AboutText = styled.p`
  font-size: 1.1rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  line-height: 1.7;
  margin-bottom: 2rem;
  font-weight: 500;
`;

const StatsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 2rem;
  margin: 3rem 0;
`;

const StatCard = styled.div`
  text-align: center;
  padding: 2rem;
  background: ${({ theme }) => theme.colors.background};
  border-radius: 15px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  box-shadow: ${({ theme }) => theme.shadows.small};
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-5px);
    box-shadow: ${({ theme }) => theme.shadows.medium};
    border-color: ${({ theme }) => theme.colors.primary};
  }
`;

const StatNumber = styled.div`
  font-size: 2.5rem;
  font-weight: 900;
  color: ${({ theme }) => theme.colors.primary};
  margin-bottom: 0.5rem;
`;

const StatLabel = styled.div`
  font-size: 1rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-weight: 500;
`;

const FeaturesGrid = styled.div`
  display: grid;
  gap: 2rem;
  margin-top: 3rem;
`;

const FeatureCard = styled.div`
  display: flex;
  gap: 1.5rem;
  padding: 1.5rem;
  background: ${({ theme }) => theme.colors.background};
  border-radius: 15px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  transition: all 0.3s ease;

  &:hover {
    transform: translateX(10px);
    border-color: ${({ theme }) => theme.colors.primary};
    box-shadow: ${({ theme }) => theme.shadows.medium};
  }
`;

const FeatureIcon = styled.div`
  width: 60px;
  height: 60px;
  background: ${({ theme }) => theme.gradients.primary};
  border-radius: 15px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.5rem;
  flex-shrink: 0;
`;

const FeatureContent = styled.div``;

const FeatureTitle = styled.h3`
  font-size: 1.2rem;
  margin-bottom: 0.5rem;
  color: ${({ theme }) => theme.colors.text};
  font-weight: 600;
`;

const FeatureDescription = styled.p`
  font-size: 1rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  line-height: 1.6;
`;

const AboutImage = styled.div`
  position: relative;
  height: 500px;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: ${({ theme }) => theme.shadows.large};
`;

const ImagePlaceholder = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: ${({ theme }) => theme.gradients.primary};
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  padding: 3rem;
  color: white;
  z-index: 2;
`;

const ImageTitle = styled.h3`
  font-size: 1.8rem;
  margin-bottom: 1.5rem;
  font-weight: 700;
  color: white;
  text-shadow: 0 2px 6px rgba(0, 0, 0, 0.4), 0 3px 10px rgba(0, 0, 0, 0.3);
  position: relative;
  z-index: 2;
  opacity: 1;
`;

const ImageDescription = styled.p`
  font-size: 1.1rem;
  margin-bottom: 2rem;
  color: white;
  line-height: 1.6;
  font-weight: 600;
  text-shadow: 0 2px 6px rgba(0, 0, 0, 0.4), 0 3px 10px rgba(0, 0, 0, 0.3);
  position: relative;
  z-index: 2;
  opacity: 1;
`;

const CTAButton = styled(motion.button)`
  background: rgba(255, 255, 255, 0.25);
  color: white;
  border: 3px solid rgba(255, 255, 255, 0.8);
  padding: 1rem 2rem;
  border-radius: 12px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
  position: relative;
  z-index: 2;

  &:hover {
    background: rgba(255, 255, 255, 0.4);
    transform: translateY(-2px);
    box-shadow: 0 12px 35px rgba(0, 0, 0, 0.4);
    border-color: rgba(255, 255, 255, 1);
  }
`;

const About = () => {
  const { currentTheme } = useTheme();
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Debug logging
    console.log('Current theme:', currentTheme);
    console.log('Background image should be visible:', currentTheme === 'light');
    
    const handleScroll = () => {
      if (!imageRef.current) return;
      
      const scrolled = window.pageYOffset;
      const rect = imageRef.current.getBoundingClientRect();
      const elementTop = rect.top + scrolled;
      
      if (scrolled > elementTop - window.innerHeight) {
        const progress = (scrolled - (elementTop - window.innerHeight)) / (window.innerHeight + rect.height);
        const yPos = progress * 50; // Subtle parallax movement
        
        if (imageRef.current) {
          imageRef.current.style.transform = `translateY(${yPos}px)`;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentTheme]);

  // Test image loading
  useEffect(() => {
    if (currentTheme === 'light') {
      const testImg = new Image();
      testImg.onload = () => console.log('Light theme background image loaded successfully');
      testImg.onerror = () => console.log('Light theme background image failed to load');
      testImg.src = 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2';
    } else {
      const testImg = new Image();
      testImg.onload = () => console.log('Dark theme background image loaded successfully');
      testImg.onerror = () => console.log('Dark theme background image failed to load');
      testImg.src = 'https://images.pexels.com/photos/3183153/pexels-photo-3183153.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2';
    }
  }, [currentTheme]);

  return (
    <AboutSection id="about">
      <BackgroundImage $isLightTheme={currentTheme === 'light'} />
      <BackgroundImageAlt 
        src={currentTheme === 'light' 
          ? "https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
          : "https://images.pexels.com/photos/3183153/pexels-photo-3183153.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
        }
        alt="Business team planning strategy"
        $isLightTheme={currentTheme === 'light'}
      />
      <TestBackground $isLightTheme={currentTheme === 'light'} />
      <ParallaxOverlay $isLightTheme={currentTheme === 'light'} />
      
      <Container>
        <SectionHeader>
          <SectionTitle>
            Data Driven Strategies, Measurable Results
          </SectionTitle>
          <SectionSubtitle>
            At Keva, we specialize in crafting innovative digital marketing strategies that drive real business growth. 
            Our expertise ensures your brand stays ahead in the competitive digital landscape.
          </SectionSubtitle>
        </SectionHeader>

        <AboutGrid>
          <AboutContent>
            <AboutText>
              Keva empowers businesses to grow online with data-driven digital marketing, innovative branding, 
              and performance-focused strategies trusted by top brands. With around 100+ happy clients, 
              we are proud to share the numbers of our milestones.
            </AboutText>

            <StatsContainer>
              <StatCard>
                <StatNumber>5+</StatNumber>
                <StatLabel>Years of Experience</StatLabel>
              </StatCard>
              <StatCard>
                <StatNumber>100+</StatNumber>
                <StatLabel>Happy Clients</StatLabel>
              </StatCard>
            </StatsContainer>

            <FeaturesGrid>
              <FeatureCard>
                <FeatureIcon>
                  <FiTarget />
                </FeatureIcon>
                <FeatureContent>
                  <FeatureTitle>Data-Driven Approach</FeatureTitle>
                  <FeatureDescription>
                    Every decision is backed by real-time analytics for maximum impact. We use data to optimize 
                    your campaigns and ensure the best possible results.
                  </FeatureDescription>
                </FeatureContent>
              </FeatureCard>

              <FeatureCard>
                <FeatureIcon>
                  <FiZap />
                </FeatureIcon>
                <FeatureContent>
                  <FeatureTitle>Creative & Innovative</FeatureTitle>
                  <FeatureDescription>
                    Cutting-edge marketing techniques to keep you ahead of the competition. We stay updated 
                    with the latest trends and technologies.
                  </FeatureDescription>
                </FeatureContent>
              </FeatureCard>

              <FeatureCard>
                <FeatureIcon>
                  <FiBarChart />
                </FeatureIcon>
                <FeatureContent>
                  <FeatureTitle>Transparent Reporting</FeatureTitle>
                  <FeatureDescription>
                    Clear insights and performance tracking, so you always know your ROI. We provide detailed 
                    reports and regular updates on your campaign performance.
                  </FeatureDescription>
                </FeatureContent>
              </FeatureCard>
            </FeaturesGrid>
          </AboutContent>

          <AboutImage ref={imageRef}>
            <ImagePlaceholder>
              <ImageTitle>Your Success is Our Mission</ImageTitle>
              <ImageDescription>
                In the fast-paced digital world, choosing the right marketing partner makes all the difference. 
                At Keva, we don't just create campaigns—we craft strategies that deliver measurable success.
              </ImageDescription>
              <CTAButton
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Let's Talk Strategy
              </CTAButton>
            </ImagePlaceholder>
          </AboutImage>
        </AboutGrid>
      </Container>
    </AboutSection>
  );
};

export default About;
