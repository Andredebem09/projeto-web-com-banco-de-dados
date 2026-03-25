import { NavLink, Outlet } from 'react-router-dom'
import { API_URL } from '../lib/api'

export function Layout() {
    return (
        <main className="app">
            <header className="header">
                <h1>CRUD de registros</h1>
            </header>

            <nav className="tabs">
                <NavLink to="/profiles" className={({ isActive }) => (isActive ? 'active' : '')}>
                    Perfis
                </NavLink>
                <NavLink to="/users" className={({ isActive }) => (isActive ? 'active' : '')}>
                    Usuários
                </NavLink>
                <NavLink to="/addresses" className={({ isActive }) => (isActive ? 'active' : '')}>
                    Endereços
                </NavLink>
            </nav>

            <Outlet />
        </main>
    )
}
