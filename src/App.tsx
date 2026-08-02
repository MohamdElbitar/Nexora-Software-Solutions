/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { LanguageProvider } from './context/LanguageContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Process from './components/Process';
import SolutionsAndWhy from './components/SolutionsAndWhy';
import CapabilitiesAndTech from './components/CapabilitiesAndTech';
import CTA from './components/CTA';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen selection:bg-nexora-primary/30 selection:text-white">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Services />
          <SolutionsAndWhy />
          <Process />
          <CapabilitiesAndTech />
          <CTA />
          <Contact />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}
