import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { Home } from './pages/Home'
import { ChapterPage } from './pages/Chapter'
import { Section11 } from './pages/Section11'
import { Exercices } from './pages/Exercices'
import { Examens } from './pages/Examens'
import { NotFound } from './pages/NotFound'

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/chapitre/:chapter" element={<ChapterPage />} />
        <Route path="/chapitre/1/1-1" element={<Section11 />} />
        <Route path="/exercices" element={<Exercices />} />
        <Route path="/examens" element={<Examens />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  )
}
