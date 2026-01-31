import { Routes, Route } from 'react-router-dom'
import { App } from '../App'
import { HomePage } from '../pages/HomePage'
import { AboutPage } from '../pages/AboutPage'

export const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<App />}>
      <Route index element={<HomePage />} />
      <Route path="about" element={<AboutPage />} />
    </Route>
  </Routes>
)
