import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Login from './pages/Login'
import Register from './pages/Register'
import ProfilePage from './pages/Profile'
import VacanciesPage from './pages/Vacancies'
import Header from './components/Header'
import VacancyPage from './pages/VacancyPage'
import ApplicationPage from './pages/Application'

function App() {
  return (
    <>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/vacancies" element={<VacanciesPage />} />
          <Route path='/vacancies/vacancy/:id' element={<VacancyPage />} />
          <Route path="/applications/:id" element={<ApplicationPage />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
