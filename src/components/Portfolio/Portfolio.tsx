import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiExternalLink, FiGithub } from 'react-icons/fi';

const PortfolioSection = styled.section`
  padding: 5rem 0;
  background: ${({ theme }) => theme.colors.surface};
  position: relative;
  overflow: hidden;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    padding: 3rem 0;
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

const SectionHeader = styled.div`
  text-align: center;
  margin-bottom: 4rem;
`;

const SectionTitle = styled.h2`
  font-size: clamp(2.5rem, 5vw, 3.5rem);
  margin-bottom: 1rem;
  
  .gradient-text {
    background: linear-gradient(135deg, 
      ${({ theme }) => theme.colors.primary}, 
      ${({ theme }) => theme.colors.secondary});
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
`;

const SectionSubtitle = styled.p`
  font-size: 1.2rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  max-width: 600px;
  margin: 0 auto;
`;

const FilterContainer = styled.div`
  display: flex;
  justify-content: center;
  margin-bottom: 3rem;
  flex-wrap: wrap;
  gap: 1rem;
`;

const FilterButton = styled(motion.button)<{ active: boolean }>`
  padding: 0.75rem 1.5rem;
  border: 2px solid ${({ theme, active }) => 
    active ? theme.colors.primary : theme.colors.border};
  background: ${({ theme, active }) => 
    active ? theme.colors.primary : 'transparent'};
  color: ${({ theme, active }) => 
    active ? 'white' : theme.colors.text};
  border-radius: 25px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-weight: 500;

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    background: ${({ theme, active }) => 
      active ? theme.colors.primary : theme.colors.primary + '10'};
  }
`;

const PortfolioGrid = styled(motion.div)`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
`;

const ProjectCard = styled(motion.div)`
  background: ${({ theme }) => theme.colors.background};
  border-radius: 20px;
  overflow: hidden;
  box-shadow: ${({ theme }) => theme.shadows.small};
  border: 1px solid ${({ theme }) => theme.colors.border};
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-10px);
    box-shadow: ${({ theme }) => theme.shadows.large};
  }
`;

const ProjectImage = styled.div<{ color: string }>`
  height: 200px;
  background: linear-gradient(135deg, 
    ${({ color }) => color}20, 
    ${({ color }) => color}40);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
`;

const ProjectImageContent = styled.div`
  text-align: center;
  color: ${({ theme }) => theme.colors.text};
  
  h3 {
    font-size: 1.5rem;
    margin-bottom: 0.5rem;
  }
  
  p {
    color: ${({ theme }) => theme.colors.textSecondary};
  }
`;

const ProjectOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  opacity: 0;
  transition: opacity 0.3s ease;
`;

const ProjectLink = styled.a`
  width: 50px;
  height: 50px;
  background: ${({ theme }) => theme.colors.primary};
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  transition: all 0.3s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.secondary};
    transform: scale(1.1);
  }
`;

const ProjectContent = styled.div`
  padding: 1.5rem;
`;

const ProjectTitle = styled.h3`
  font-size: 1.3rem;
  margin-bottom: 0.5rem;
  color: ${({ theme }) => theme.colors.text};
`;

const ProjectDescription = styled.p`
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-bottom: 1rem;
  line-height: 1.6;
`;

const ProjectTags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
`;

const ProjectTag = styled.span`
  background: ${({ theme }) => theme.colors.primary + '20'};
  color: ${({ theme }) => theme.colors.primary};
  padding: 0.25rem 0.75rem;
  border-radius: 15px;
  font-size: 0.8rem;
  font-weight: 500;
`;

const projects = [
  {
    id: 1,
    title: 'E-commerce Mobile App',
    description: 'A full-featured mobile shopping app with payment integration and real-time inventory management.',
    category: 'app',
    tags: ['React Native', 'Node.js', 'MongoDB'],
    color: '#6366f1',
    demoLink: '#',
    githubLink: '#'
  },
  {
    id: 2,
    title: 'Corporate Website Redesign',
    description: 'Modern, responsive website redesign for a leading technology company with improved UX.',
    category: 'web',
    tags: ['React', 'TypeScript', 'Styled Components'],
    color: '#8b5cf6',
    demoLink: '#',
    githubLink: '#'
  },
  {
    id: 3,
    title: 'Brand Identity Package',
    description: 'Complete brand identity design including logo, business cards, and marketing materials.',
    category: 'design',
    tags: ['Logo Design', 'Brand Identity', 'Print Design'],
    color: '#06b6d4',
    demoLink: '#',
    githubLink: '#'
  },
  {
    id: 4,
    title: 'Social Media Campaign',
    description: 'Strategic social media management and content creation for a retail brand.',
    category: 'social',
    tags: ['Content Strategy', 'Social Media', 'Analytics'],
    color: '#10b981',
    demoLink: '#',
    githubLink: '#'
  },
  {
    id: 5,
    title: 'Progressive Web App',
    description: 'Fast, responsive PWA with offline capabilities and push notifications.',
    category: 'web',
    tags: ['PWA', 'Service Workers', 'React'],
    color: '#f59e0b',
    demoLink: '#',
    githubLink: '#'
  },
  {
    id: 6,
    title: 'Mobile Game UI Design',
    description: 'Intuitive and engaging user interface design for a mobile puzzle game.',
    category: 'design',
    tags: ['UI/UX', 'Mobile Design', 'Game Design'],
    color: '#ef4444',
    demoLink: '#',
    githubLink: '#'
  }
];

const categories = [
  { id: 'all', label: 'All Projects' },
  { id: 'app', label: 'App Development' },
  { id: 'web', label: 'Web Development' },
  { id: 'design', label: 'Graphic Design' },
  { id: 'social', label: 'Social Media' }
];

const Portfolio = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const filteredProjects = selectedCategory === 'all' 
    ? projects 
    : projects.filter(project => project.category === selectedCategory);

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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <PortfolioSection id="portfolio">
      <Container>
        <SectionHeader>
          <SectionTitle>
            Our <span className="gradient-text">Portfolio</span>
          </SectionTitle>
          <SectionSubtitle>
            Explore our latest work and see how we've helped businesses achieve their digital goals.
          </SectionSubtitle>
        </SectionHeader>

        <FilterContainer>
          {categories.map((category) => (
            <FilterButton
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              active={selectedCategory === category.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category.label}
            </FilterButton>
          ))}
        </FilterContainer>

        <PortfolioGrid
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              variants={itemVariants}
              whileHover={{ 
                y: -10,
                transition: { duration: 0.3 }
              }}
            >
              <ProjectImage color={project.color}>
                <ProjectImageContent>
                  <h3>{project.title}</h3>
                  <p>{project.category}</p>
                </ProjectImageContent>
                <ProjectOverlay>
                  <ProjectLink href={project.demoLink} target="_blank">
                    <FiExternalLink />
                  </ProjectLink>
                  <ProjectLink href={project.githubLink} target="_blank">
                    <FiGithub />
                  </ProjectLink>
                </ProjectOverlay>
              </ProjectImage>
              <ProjectContent>
                <ProjectTitle>{project.title}</ProjectTitle>
                <ProjectDescription>{project.description}</ProjectDescription>
                <ProjectTags>
                  {project.tags.map((tag, index) => (
                    <ProjectTag key={index}>{tag}</ProjectTag>
                  ))}
                </ProjectTags>
              </ProjectContent>
            </ProjectCard>
          ))}
        </PortfolioGrid>
      </Container>
    </PortfolioSection>
  );
};

export default Portfolio;
