import { Navigate, Route, Routes } from 'react-router-dom'
import DocumentMeta from './components/DocumentMeta.jsx'
import Layout from './components/Layout.jsx'
import About from './pages/About.jsx'
import ConstellationPage from './pages/ConstellationPage.jsx'
import Contact from './pages/Contact.jsx'
import Home from './pages/Home.jsx'
import Project from './pages/Project.jsx'
import Recruiter from './pages/Recruiter.jsx'
import Stack from './pages/Stack.jsx'
import UniversePage from './pages/UniversePage.jsx'
import Work from './pages/Work.jsx'

export default function App() {
  return (
    <>
      <DocumentMeta />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/universe" element={<UniversePage />} />
          <Route path="/stack" element={<Stack />} />
          <Route path="/architect" element={<Navigate to="/stack" replace />} />
          <Route path="/recruiter" element={<Recruiter />} />
          <Route path="/work" element={<Work />} />
          <Route path="/work/:slug" element={<Project />} />
          <Route path="/constellation" element={<ConstellationPage />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </>
  )
}
