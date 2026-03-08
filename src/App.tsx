import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Header } from '@/components/layout/Header'
import { PageContainer } from '@/components/layout/PageContainer'
import { LandingPage } from '@/pages/LandingPage'
import { PlanFormPage } from '@/pages/PlanFormPage'
import { ReportPage } from '@/pages/ReportPage'

function App() {
  return (
    <BrowserRouter>
      <Header />
      <PageContainer>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/plan" element={<PlanFormPage />} />
          <Route path="/report" element={<ReportPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </PageContainer>
    </BrowserRouter>
  )
}

export default App
