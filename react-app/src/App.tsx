import { useEffect, useState } from 'react';
import Footer from './components/Footer';
import AboutPage from './components/pages/AboutPage';
import BriefPlayground from './components/pages/BriefPlayground';
import ContactPage from './components/pages/ContactPage';
import HomePage from './components/pages/HomePage';
import WorkPage from './components/pages/WorkPage';
import CustomCursor from './components/CustomCursor';
import { GlitchHeadingProvider } from './components/GlitchHeading';
import { InteractionSoundsProvider } from './components/InteractionSounds';
import RubiksCube from './components/RubiksCube';
import ScrollEnhancements from './components/ScrollEnhancements';
import ScrambleDecode from './components/ScrambleDecode';
import SiteHeader from './components/SiteHeader';
import './App.css';

function App() {
  const [splashState, setSplashState] = useState<'visible' | 'exiting' | 'hidden'>('visible');

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setSplashState('hidden');
      return;
    }

    const exitTimer = window.setTimeout(() => setSplashState('exiting'), 1000);
    const removeTimer = window.setTimeout(() => setSplashState('hidden'), 1320);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  return (
    <InteractionSoundsProvider>
      <a
        className="skip-to-content"
        href="#main-content"
        onClick={() => setSplashState('hidden')}
      >
        Skip to main content
      </a>
      <CustomCursor />
      <ScrollEnhancements />
      {splashState !== 'hidden' && (
        <div
          className={`splash-screen${splashState === 'exiting' ? ' is-exiting' : ''}`}
          role="region"
          aria-label="Portfolio introduction"
        >
          <div className="splash-content">
            <div className="splash-topline">
              <p className="splash-kicker">Graphic designer &amp; developer</p>
              <span className="splash-index" aria-hidden="true">01 / 04</span>
            </div>
            <div className="splash-brand-row">
              <span
                className="splash-wordmark"
                data-text="Sisonke Miya"
                aria-label="Sisonke Miya"
              >
                <ScrambleDecode text="Sisonke Miya" />
              </span>
              <div className="splash-cube-lockup">
                <RubiksCube />
                <span className="splash-cube-signature" aria-hidden="true">
                  <ScrambleDecode text="Sisonke Miya" />
                </span>
              </div>
            </div>
            <div className="splash-progress"><span /></div>
            <div className="splash-footer">
              <p className="splash-caption">Good ideas. Great type. Buttons that work.</p>
              <span className="splash-location">Johannesburg · South Africa</span>
            </div>
          </div>
        </div>
      )}
      <div className="site">
        <GlitchHeadingProvider>
          <SiteHeader />
          <main id="main-content" tabIndex={-1}>
            <HomePage />
            <AboutPage />
            <WorkPage />
            <BriefPlayground />
            <ContactPage />
          </main>
        </GlitchHeadingProvider>
        <Footer />
      </div>
    </InteractionSoundsProvider>
  );
}

export default App;
