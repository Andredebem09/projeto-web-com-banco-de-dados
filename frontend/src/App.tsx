import { Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { AddressesPage } from './pages/AddressesPage'
import { HomeRedirect } from './pages/HomeRedirect'
import { ProfilesPage } from './pages/ProfilesPage'
import { UsersPage } from './pages/UsersPage'
import './App.css'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomeRedirect />} />
        <Route path="profiles" element={<ProfilesPage />} />
        <Route path="users" element={<UsersPage />} />
        <Route path="addresses" element={<AddressesPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/profiles" replace />} />
    </Routes>
  )
}

export default App
