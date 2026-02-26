import { useState, useEffect } from 'react';
import { getPortfolioData } from './api';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './App.css';

export default function App() {
  const [portfolioData, setPortfolioData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getPortfolioData()
      .then((res) => {
        setPortfolioData(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to load portfolio data:', err);
        setError('Failed to load data from server.');
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="app-loading">
        <div className="app-loading__inner">
          <div className="app-loading__logo">
            <span>&lt;</span>HI<span>/&gt;</span>
          </div>
          <div className="spinner"></div>
          <p>Loading Portfolio...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <Navbar />

      <main>
        <Hero data={portfolioData?.personal} />

        <div className="divider"></div>
        <About data={portfolioData?.personal} />

        <div className="divider"></div>
        <Experience data={portfolioData?.experience} />

        <div className="divider"></div>
        <Projects data={portfolioData?.projects} />

        <div className="divider"></div>
        <Skills data={portfolioData?.skills} />

        <div className="divider"></div>
        <Education data={portfolioData?.education} />

        <div className="divider"></div>
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
