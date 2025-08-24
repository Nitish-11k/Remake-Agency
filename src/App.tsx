import React from 'react';
import { ThemeProvider } from 'styled-components';
import { lightTheme, darkTheme } from './styles/theme';
import { useTheme } from './hooks/useTheme';
import { GlobalStyles } from './styles/GlobalStyles';

// Components
import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import Services from './components/Services/Services';
import About from './components/About/About';
import Portfolio from './components/Portfolio/Portfolio';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';
import ParallaxBackground from './components/ParallaxBackground/ParallaxBackground';

const App = () => {
  const { currentTheme, toggleTheme } = useTheme();

  return (
    <ThemeProvider theme={currentTheme === 'light' ? lightTheme : darkTheme}>
      <GlobalStyles />
      <ParallaxBackground />
      <Header toggleTheme={toggleTheme} currentTheme={currentTheme} />
      <Hero />
      <Services />
      <About />
      <Portfolio />
      <Contact />
      <Footer />
    </ThemeProvider>
  );
};

export default App;
