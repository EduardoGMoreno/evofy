import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { FaBolt } from 'react-icons/fa';
import { HiMenu } from 'react-icons/hi';

import './Header.css';

const navLinks = [
    {
        path: '/',
        display: 'Inicio',
    },
    {
        path: '/dashboard',
        display: 'Dashboard',
    },
    {
        path: '/recompensas',
        display: 'Recompensas',
    },
    {
        path: '/ranking',
        display: 'Ranking',
    },
]

const Header = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <header className = 'header'>
            <div className = 'header-container'>
                <NavLink to = '/' className = 'logo'>
                    <div className = 'header-logo-icon'>
                        <FaBolt size = {32} color = '#ffa400'/>
                    </div>

                    <span className = 'header-logo-text'>Evofy</span>
                </NavLink>

                <nav className = {`header-nav $ {isMenuOpen ? 'show-menu' : ''}`}>
                    <ul className = 'menu'>
                        {navLinks.map((link, index) => (
                            <li key = {index}>
                                <NavLink
                                    to = {link.path}
                                    className = {({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
                                    onClick = {() => setMenuOpen(false)}
                                >
                                    {link.display}
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className = 'header-actions'>
                    <NavLink>
                        <button className = 'login-button'>Iniciar Sesión</button>
                    </NavLink>

                    <NavLink>
                        <button className = 'signup-button'>Registrarse</button>
                    </NavLink>
                </div>

                <button className = 'menu-toggle' onClick = {() => setMenuOpen(!menuOpen)} aria-label = 'Toggle menu'>
                    <HiMenu size = {28} />
                </button>
            </div> 
        </header>
    )
}

export default Header;