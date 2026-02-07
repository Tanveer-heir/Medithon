import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import DrugRecommendations from './pages/DrugRecommendations'
import DrugExplorer from './pages/DrugExplorer'
import PrescriptionOCR from './pages/PrescriptionOCR'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/recommendations" element={<Layout><DrugRecommendations /></Layout>} />
      <Route path="/explorer" element={<Layout><DrugExplorer /></Layout>} />
      <Route path="/prescription" element={<Layout><PrescriptionOCR /></Layout>} />
    </Routes>
  )
}
