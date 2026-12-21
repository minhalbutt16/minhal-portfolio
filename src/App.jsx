import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import ProblemsOwned from './components/ProblemsOwned';
import Timeline from './components/Timeline';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import SkillsBookModal from './components/SkillsBookModal';
import ResumeModal from './components/ResumeModal';

export default function App() {
  const [skillsBookOpen, setSkillsBookOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-studio text-stone-100">
      <Navbar
        onOpenSkillsBook={() => setSkillsBookOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main>
        <Hero
          onOpenSkillsBook={() => setSkillsBookOpen(true)}
          onOpenResume={() => setResumeOpen(true)}
        />
        <Projects />
        <ProblemsOwned />
        <Timeline />
        <About onOpenSkillsBook={() => setSkillsBookOpen(true)} />
        <Contact />
      </main>

      <Footer />

      {skillsBookOpen && <SkillsBookModal onClose={() => setSkillsBookOpen(false)} />}
      {resumeOpen && <ResumeModal onClose={() => setResumeOpen(false)} />}
    </div>
  );
}
