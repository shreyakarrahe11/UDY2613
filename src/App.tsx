import {MotionConfig} from 'framer-motion';
import {BrowserRouter, Route, Routes} from 'react-router-dom';
import {About} from './components/About';
import {ContactSection} from './components/ContactSection';
import {Footer} from './components/Footer';
import {Hero} from './components/Hero';
import {PortfolioSection} from './components/PortfolioSection';
import {ResearchSection} from './components/ResearchSection';
import {ResumeSection} from './components/ResumeSection';
import {Sidebar} from './components/Sidebar';
import {Skills} from './components/Skills';
import {NotFoundPage} from './pages/NotFoundPage';

function HomePage() {
  return (
    <div className="min-h-screen w-full bg-[#181C1B] text-[#F4F5F2] lg:flex">
      <Sidebar />

      <div className="flex min-h-screen min-w-0 flex-1 flex-col">
        <main className="w-full flex-1">
          <Hero />
          <About />
          <Skills />
          <PortfolioSection />
          <ResearchSection />
          <ResumeSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  );
}
