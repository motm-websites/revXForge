import { Routes, Route } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import HomePage from './pages/HomePage'
import ResearchHubPage from './pages/ResearchHubPage'
import BenchmarksPage from './pages/BenchmarksPage'
import CalculatorsPage from './pages/CalculatorsPage'
import DiagnosticPage from './pages/DiagnosticPage'
import FrameworksPage from './pages/FrameworksPage'
import PlaybooksPage from './pages/PlaybooksPage'
import FounderEducationPage from './pages/FounderEducationPage'
import ReportsPage from './pages/ReportsPage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import TopicsPage from './pages/TopicsPage'
import MethodologyPage from './pages/MethodologyPage'
import EditorialStandardsPage from './pages/EditorialStandardsPage'
import SourcesPage from './pages/SourcesPage'
import NotFoundPage from './pages/NotFoundPage'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="research" element={<ResearchHubPage />} />
        <Route path="benchmarks" element={<BenchmarksPage />} />
        <Route path="calculators" element={<CalculatorsPage />} />
        <Route path="diagnostic" element={<DiagnosticPage />} />
        <Route path="frameworks" element={<FrameworksPage />} />
        <Route path="playbooks" element={<PlaybooksPage />} />
        <Route path="founder-education" element={<FounderEducationPage />} />
        <Route path="reports" element={<ReportsPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="topics" element={<TopicsPage />} />
        <Route path="methodology" element={<MethodologyPage />} />
        <Route path="editorial-standards" element={<EditorialStandardsPage />} />
        <Route path="sources" element={<SourcesPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
