import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { 
  FiGlobe, 
  FiImage, 
  FiType, 
  FiShare2,
  FiBarChart,
  FiTrendingUp
} from 'react-icons/fi';

const ServicesSection = styled.section`
  padding: 5rem 0;
  background: ${({ theme }) => theme.colors.background};
  position: relative;
  overflow: hidden;
  scroll-margin-top: 80px;
`;

const BackgroundPattern = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-image: 
    radial-gradient(circle at 25% 25%, ${({ theme }) => theme.colors.primary}05 0%, transparent 50%),
    radial-gradient(circle at 75% 75%, ${({ theme }) => theme.colors.secondary}05 0%, transparent 50%);
  pointer-events: none;
  z-index: 1;
`;

const FloatingDot = styled(motion.div)<{ 
  size: string; 
  top: string; 
  left: string; 
  delay: number;
}>`
  position: absolute;
  width: ${({ size }) => size};
  height: ${({ size }) => size};
  background: ${({ theme }) => theme.colors.primary};
  border-radius: 50%;
  opacity: 0.1;
  top: ${({ top }) => top};
  left: ${({ left }) => left};
  animation: floatDot 8s ease-in-out infinite;
  animation-delay: ${({ delay }) => delay}s;

  @keyframes floatDot {
    0%, 100% { transform: translateY(0px) scale(1); }
    50% { transform: translateY(-15px) scale(1.1); }
  }
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  position: relative;
  z-index: 2;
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

const ServicesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;
  margin-top: 3rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
`;

const ServiceCard = styled(motion.div)`
  background: ${({ theme }) => theme.colors.surface};
  padding: 2.5rem;
  border-radius: 20px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  box-shadow: ${({ theme }) => theme.shadows.small};
  transition: all 0.3s ease;
  cursor: pointer;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: ${({ theme }) => theme.gradients.primary};
    transform: scaleX(0);
    transition: transform 0.3s ease;
  }

  &:hover::before {
    transform: scaleX(1);
  }

  &:hover {
    transform: translateY(-10px);
    box-shadow: ${({ theme }) => theme.shadows.large};
    border-color: ${({ theme }) => theme.colors.primary};
  }

  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(135deg, 
      ${({ theme }) => theme.colors.primary}05, 
      ${({ theme }) => theme.colors.secondary}05);
    opacity: 0;
    transition: opacity 0.3s ease;
  }

  &:hover::after {
    opacity: 1;
  }
`;

const ServiceIcon = styled.div`
  width: 70px;
  height: 70px;
  background: ${({ theme }) => theme.gradients.primary};
  border-radius: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.5rem;
  color: white;
  font-size: 2rem;
  transition: all 0.3s ease;
  box-shadow: ${({ theme }) => theme.shadows.small};
  position: relative;
  z-index: 2;

  ${ServiceCard}:hover & {
    transform: scale(1.1) rotate(5deg);
    box-shadow: ${({ theme }) => theme.shadows.medium};
  }
`;

const ServiceTitle = styled.h3`
  font-size: 1.5rem;
  margin-bottom: 1rem;
  color: ${({ theme }) => theme.colors.text};
  font-weight: 700;
  text-shadow: 0 1px 2px rgba(20, 50, 130, 0.1);
  letter-spacing: -0.01em;
  position: relative;
  z-index: 2;
`;

const ServiceDescription = styled.p`
  color: ${({ theme }) => theme.colors.textSecondary};
  line-height: 1.6;
  margin-bottom: 1.5rem;
  font-size: 1rem;
  font-weight: 500;
  letter-spacing: 0.01em;
  position: relative;
  z-index: 2;
`;

const ViewDetailsButton = styled.button`
  background: transparent;
  color: ${({ theme }) => theme.colors.primary};
  border: none;
  padding: 0;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 1rem;
  text-decoration: underline;
  text-underline-offset: 3px;
  position: relative;
  letter-spacing: 0.02em;
  z-index: 2;

  &::after {
    content: '';
    position: absolute;
    bottom: -2px;
    left: 0;
    width: 0;
    height: 2px;
    background: ${({ theme }) => theme.colors.secondary};
    transition: width 0.3s ease;
  }

  &:hover::after {
    width: 100%;
  }

  &:hover {
    color: ${({ theme }) => theme.colors.secondary};
  }
`;

const services = [
  {
    id: 1,
    icon: <FiGlobe />,
    title: 'Web Development',
    description: 'Custom, responsive, and high-performance websites tailored for your business. We create fast, SEO-optimized, and user-friendly sites to enhance brand presence and drive conversions.',
  },
  {
    id: 2,
    icon: <FiImage />,
    title: 'Content Marketing',
    description: 'Engaging, high-quality content that attracts, informs, and converts. Our content marketing strategies boost brand authority, improve search rankings, and connect you with your ideal audience.',
  },
  {
    id: 3,
    icon: <FiTrendingUp />,
    title: 'PPC Advertising',
    description: 'Maximize ROI with our targeted PPC campaigns. We craft high-converting ads on Google, Facebook, and other platforms to drive traffic, generate leads, and grow your revenue.',
  },
  {
    id: 4,
    icon: <FiShare2 />,
    title: 'Email Marketing',
    description: 'Personalized email campaigns designed to nurture leads and increase sales. We ensure your messages land in inboxes, engage readers, and drive measurable business growth.',
  },
  {
    id: 5,
    icon: <FiType />,
    title: 'Branding & Design',
    description: 'From logos to complete brand identity, we create visually stunning and impactful designs that resonate with your audience and establish a lasting brand impression.',
  },
  {
    id: 6,
    icon: <FiBarChart />,
    title: 'Social Media Marketing',
    description: 'Grow your online presence with our strategic social media marketing. We create engaging content, manage campaigns, and build communities across Instagram, Facebook, LinkedIn, and more.',
  }
];

const Services = () => {
  return (
    <ServicesSection id="services">
      <BackgroundPattern />
      <FloatingDot size="8px" top="15%" left="10%" delay={0} />
      <FloatingDot size="12px" top="25%" left="85%" delay={2} />
      <FloatingDot size="6px" top="75%" left="15%" delay={4} />
      <FloatingDot size="10px" top="85%" left="80%" delay={6} />
      
      <Container>
        <SectionHeader>
          <SectionTitle>
            Digital Solutions That Drive Real Results
          </SectionTitle>
          <SectionSubtitle>
            We offer comprehensive digital solutions to help your business grow and succeed in the digital world. 
            Our expertise ensures your brand stays ahead in the competitive digital landscape.
          </SectionSubtitle>
        </SectionHeader>

        <ServicesGrid>
          {services.map((service, index) => (
            <ServiceCard
              key={service.id}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2, delay: index * 0.1 }}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <ServiceIcon>
                {service.icon}
              </ServiceIcon>
              <ServiceTitle>{service.title}</ServiceTitle>
              <ServiceDescription>{service.description}</ServiceDescription>
              <ViewDetailsButton>
                View Details
              </ViewDetailsButton>
            </ServiceCard>
          ))}
        </ServicesGrid>
      </Container>
    </ServicesSection>
  );
};

export default Services;
