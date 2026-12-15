import styles from './App.module.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { MyNavbar } from './components/Navbar/Navbar';
import { Hero } from './components/Hero/Hero';
import { Commissions } from './components/Commissions/Commissions';
import { ExperienceV2 } from './components/ExperienceV2/ExperienceV2';
import { ProjectsV2 } from './components/ProjectsV2/ProjectsV2';
import { Contact } from './components/Contact/Contact';
import { NotFound } from './components/NotFound/NotFound';
import { useLocation } from 'react-router-dom';

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

function AppContent() {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <div className={`${styles.App}${isHome ? ` ${styles.homeLayout}` : ''}`}>
      <a href="#main" className={styles.skipLink}>Skip to content</a>
      <MyNavbar />
      <main id="main" className={styles.contentWrapper}>
        <Routes>
          <Route path="/" element={<Hero />} />
          <Route path="/commissions" element={<Commissions />} />
          <Route path="/experience" element={<ExperienceV2 />} />
          <Route path="/projects" element={<ProjectsV2 />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Contact />
    </div>
  );
}

export default App;