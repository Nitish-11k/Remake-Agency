import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FiTarget, FiZap, FiBarChart } from 'react-icons/fi';

const AboutSection = styled.section`
  padding: 5rem 0;
  background: ${({ theme }) => theme.colors.surface};
  position: relative;
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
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
  border-radius: 20px;
  box-shadow: ${({ theme }) => theme.shadows.small};
  border: 1px solid ${({ theme }) => theme.colors.border};
  transition: all 0.3s ease;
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
    transition: transform 0.3s ease;
  }

  &:hover::before {
    transform: scaleX(1);
  }

  &:hover {
    transform: translateY(-5px);
    box-shadow: ${({ theme }) => theme.shadows.medium};
  }
`;

const StatNumber = styled.div`
  font-size: 3rem;
  font-weight: 900;
  color: ${({ theme }) => theme.colors.primary};
  margin-bottom: 0.5rem;
  text-shadow: 0 2px 4px rgba(20, 50, 130, 0.1);
`;

const StatLabel = styled.div`
  font-size: 1rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
`;

const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
  margin-top: 2rem;
`;

const FeatureCard = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  padding: 1.5rem;
  background: ${({ theme }) => theme.colors.background};
  border-radius: 15px;
  box-shadow: ${({ theme }) => theme.shadows.small};
  border: 1px solid ${({ theme }) => theme.colors.border};
  transition: all 0.3s ease;

  &:hover {
    transform: translateX(10px);
    box-shadow: ${({ theme }) => theme.shadows.medium};
    border-color: ${({ theme }) => theme.colors.accent};
  }
`;

const FeatureIcon = styled.div`
  width: 50px;
  height: 50px;
  background: ${({ theme }) => theme.gradients.primary};
  border-radius: 15px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.5rem;
  flex-shrink: 0;
  box-shadow: ${({ theme }) => theme.shadows.small};
`;

const FeatureContent = styled.div``;

const FeatureTitle = styled.h4`
  font-size: 1.1rem;
  margin-bottom: 0.5rem;
  color: ${({ theme }) => theme.colors.text};
  font-weight: 600;
  text-shadow: 0 1px 2px rgba(20, 50, 130, 0.1);
`;

const FeatureDescription = styled.p`
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 0.9rem;
  line-height: 1.5;
  margin: 0;
  font-weight: 500;
`;

const AboutImage = styled.div`
  text-align: center;
  position: relative;
`;

const ImagePlaceholder = styled.div`
  background: ${({ theme }) => theme.gradients.primary};
  border-radius: 25px;
  padding: 4rem 2rem;
  color: white;
  text-align: center;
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

const ImageTitle = styled.h3`
  font-size: 1.8rem;
  margin-bottom: 1rem;
  font-weight: 700;
  color: white;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.4), 0 4px 12px rgba(0, 0, 0, 0.3);
  position: relative;
  z-index: 2;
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
  return (
    <AboutSection id="about">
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

          <AboutImage>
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
