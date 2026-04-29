import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Login from './pages/Login'
import Register from './pages/Register'
import ProfilePage from './pages/Profile'
import VacanciesPage from './pages/Vacancies'
import Header from './components/Header'
import VacancyPage from './pages/VacancyPage'
import ApplicationPage from './pages/Application'
import Store from './store/Store'
import React, { useContext, useEffect } from 'react'
import axios from 'axios'
import { API_URL } from './config'

interface State {
  store: Store
}

const store = new Store();

export const Context = React.createContext<State>({ store });

function App() {
  const { store } = useContext(Context);

useEffect(() => {
  axios.get("/profile/profiles/me", {
    baseURL: API_URL,
    withCredentials: true,
  }) // или /profile
    .then(() => {
      store.setIsAuth(true);
    })
    .catch(() => {
      store.setIsAuth(false);
    });
}, []);

  return (
    <Context.Provider value={{ store }}>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/site/login" element={<Login />} />
          <Route path="/site/register" element={<Register />} />
          <Route path="/site/profile" element={<ProfilePage />} />
          <Route path="/site/vacancies" element={<VacanciesPage />} />
          <Route path='/site/vacancies/vacancy/:id' element={<VacancyPage />} />
          <Route path="/site/applications/:id" element={<ApplicationPage />} />
        </Routes>
      </BrowserRouter>
    </Context.Provider>
  )
}

export default App
