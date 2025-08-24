import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FiTwitter, FiLinkedin, FiInstagram, FiFacebook } from 'react-icons/fi';

const FooterContainer = styled.footer`
  background: ${({ theme }) => theme.colors.surface};
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  padding: 3rem 0 1rem;
  position: relative;
  overflow: hidden;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    padding: 2rem 0 1rem;
  }
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    padding: 0 1rem;
  }
`;

const FooterGrid = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr;
  gap: 3rem;
  margin-bottom: 2rem;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: 1fr 1fr;
    gap: 2rem;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

const FooterSection = styled.div``;

const FooterTitle = styled.h3`
  font-size: 1.3rem;
  margin-bottom: 1.5rem;
  color: ${({ theme }) => theme.colors.text};
`;

const FooterLinks = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

const FooterLink = styled.li`
  margin-bottom: 0.75rem;
`;

const FooterLinkAnchor = styled.button`
  background: none;
  border: none;
  color: ${({ theme }) => theme.colors.textSecondary};
  text-decoration: none;
  transition: color 0.3s ease;
  font-size: 0.9rem;
  cursor: pointer;
  padding: 0;
  margin: 0;
  text-align: left;
  width: auto;

  &:hover {
    color: ${({ theme }) => theme.colors.primary};
  }
`;

const SocialLinks = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
`;

const SocialLink = styled(motion.a)`
  width: 40px;
  height: 40px;
  background: ${({ theme }) => theme.colors.background};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({ theme }) => theme.colors.textSecondary};
  transition: all 0.3s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.primary};
    color: white;
    border-color: ${({ theme }) => theme.colors.primary};
    transform: translateY(-2px);
  }
`;

const FooterBottom = styled.div`
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  padding-top: 2rem;
  text-align: center;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 0.9rem;
`;

const Copyright = styled.p`
  margin: 0;
`;

const FooterContent = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr;
  gap: 3rem;
  margin-bottom: 2rem;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: 1fr 1fr;
    gap: 2rem;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

const FooterLogo = styled.h2`
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 1rem;
  color: ${({ theme }) => theme.colors.primary};
`;

const FooterDescription = styled.p`
  color: ${({ theme }) => theme.colors.textSecondary};
  line-height: 1.6;
  margin-bottom: 1.5rem;
`;

const FooterBottomLinks = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0;
  margin-top: 1rem;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    flex-direction: column;
    gap: 0.5rem;
  }
`;

const Footer = () => {
  const handleFooterNavClick = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerHeight = 80; // Height of fixed header
      const elementPosition = element.offsetTop - headerHeight;
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <FooterSection>
      <Container>
        <FooterContent>
          <FooterSection>
            <FooterLogo>Keva</FooterLogo>
            <FooterDescription>
              Empowering businesses with innovative digital solutions. 
              We create experiences that drive growth and success.
            </FooterDescription>
            <SocialLinks>
              <SocialLink href="#" aria-label="Facebook">
                <FiFacebook />
              </SocialLink>
              <SocialLink href="#" aria-label="Twitter">
                <FiTwitter />
              </SocialLink>
              <SocialLink href="#" aria-label="Instagram">
                <FiInstagram />
              </SocialLink>
              <SocialLink href="#" aria-label="LinkedIn">
                <FiLinkedin />
              </SocialLink>
            </SocialLinks>
          </FooterSection>

          <FooterSection>
            <FooterTitle>Quick Links</FooterTitle>
            <FooterLinks>
                          <FooterLink>
              <FooterLinkAnchor onClick={() => handleFooterNavClick('home')}>Home</FooterLinkAnchor>
            </FooterLink>
            <FooterLink>
              <FooterLinkAnchor onClick={() => handleFooterNavClick('services')}>Services</FooterLinkAnchor>
            </FooterLink>
            <FooterLink>
              <FooterLinkAnchor onClick={() => handleFooterNavClick('about')}>About</FooterLinkAnchor>
            </FooterLink>
            <FooterLink>
              <FooterLinkAnchor onClick={() => handleFooterNavClick('portfolio')}>Portfolio</FooterLinkAnchor>
            </FooterLink>
            <FooterLink>
              <FooterLinkAnchor onClick={() => handleFooterNavClick('contact')}>Contact</FooterLinkAnchor>
            </FooterLink>
            </FooterLinks>
          </FooterSection>

          <FooterSection>
            <FooterTitle>Services</FooterTitle>
            <FooterLinks>
                          <FooterLink>
              <FooterLinkAnchor onClick={() => handleFooterNavClick('services')}>Web Development</FooterLinkAnchor>
            </FooterLink>
            <FooterLink>
              <FooterLinkAnchor onClick={() => handleFooterNavClick('services')}>App Development</FooterLinkAnchor>
            </FooterLink>
            <FooterLink>
              <FooterLinkAnchor onClick={() => handleFooterNavClick('services')}>Graphic Design</FooterLinkAnchor>
            </FooterLink>
            <FooterLink>
              <FooterLinkAnchor onClick={() => handleFooterNavClick('services')}>Logo Design</FooterLinkAnchor>
            </FooterLink>
            <FooterLink>
              <FooterLinkAnchor onClick={() => handleFooterNavClick('services')}>Digital Marketing</FooterLinkAnchor>
            </FooterLink>
            </FooterLinks>
          </FooterSection>

          <FooterSection>
            <FooterTitle>Support</FooterTitle>
            <FooterLinks>
                          <FooterLink>
              <FooterLinkAnchor onClick={() => handleFooterNavClick('contact')}>Contact Us</FooterLinkAnchor>
            </FooterLink>
            <FooterLink>
              <FooterLinkAnchor onClick={() => handleFooterNavClick('contact')}>Get Quote</FooterLinkAnchor>
            </FooterLink>
            <FooterLink>
              <FooterLinkAnchor onClick={() => handleFooterNavClick('contact')}>FAQ</FooterLinkAnchor>
            </FooterLink>
            <FooterLink>
              <FooterLinkAnchor onClick={() => handleFooterNavClick('contact')}>Privacy Policy</FooterLinkAnchor>
            </FooterLink>
            <FooterLink>
              <FooterLinkAnchor onClick={() => handleFooterNavClick('contact')}>Terms of Service</FooterLinkAnchor>
            </FooterLink>
            </FooterLinks>
          </FooterSection>
        </FooterContent>

        <FooterBottom>
          <Copyright>
            © 2024 Keva. All rights reserved.
          </Copyright>
          <FooterBottomLinks>
            <FooterLinkAnchor onClick={() => handleFooterNavClick('contact')}>Privacy Policy</FooterLinkAnchor>
            <span style={{ color: '#6b7280', margin: '0 0.5rem' }}>|</span>
            <FooterLinkAnchor onClick={() => handleFooterNavClick('contact')}>Terms of Service</FooterLinkAnchor>
          </FooterBottomLinks>
        </FooterBottom>
      </Container>
    </FooterSection>
  );
};

export default Footer;
