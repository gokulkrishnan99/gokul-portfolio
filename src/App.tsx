import { Route, Routes } from 'react-router';
import { Layout } from './components/layout/Layout';
import { siteConfig } from './data/config';
import { AboutPage } from './pages/About/AboutPage';
import { ContactPage } from './pages/Contact/ContactPage';
import { HomePage } from './pages/Home/HomePage';
import { NotFoundPage } from './pages/NotFound/NotFoundPage';
import { AgenticPipelinePage } from './pages/ProjectDetail/AgenticPipelinePage';
import { HealTriagePage } from './pages/ProjectDetail/HealTriagePage';
import { ProjectsPage } from './pages/Projects/ProjectsPage';

export function AppRoutes() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        {siteConfig.features.enterpriseCaseStudy ? (
          <Route path="/projects/agentic-qa-pipeline" element={<AgenticPipelinePage />} />
        ) : null}
        <Route path="/projects/healtriage-qa" element={<HealTriagePage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Layout>
  );
}
