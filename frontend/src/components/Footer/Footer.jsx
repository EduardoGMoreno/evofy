import { NavLink } from 'react-router-dom';
import { FaBolt, FaFacebook, FaTwitter, FaInstagram } from 'react-icons/fa';

import './Footer.css';

const Footer = () => {
    return (
        <footer className = 'footer'>
            <div className = 'footer-container'>
                <div className = 'footer-grid'>
                    <div className = 'footer-brand'>
                        <div className = 'footer-logo'>
                            <div className = 'footer-logo-icon'>
                                <FaBolt size = {32} color = '#ffa400' />
                            </div>

                            <span className = 'footer-logo-text'>Evofy</span>
                        </div>

                        <p className = 'tagline'>
                            Transforma tus hábitos, transforma tu ciudad. Gana recompensas por vivir de manera sostenible.
                        </p>

                        <div className = 'social'>
                            <a href = "#" className = 'social-link' aria-label = 'Facebook'>
                                <FaFacebook size = {24} />
                            </a>

                            <a href = "#" className = 'social-link' aria-label = 'Twitter'>
                                <FaTwitter size = {24} />
                            </a>

                            <a href = "#" className = 'social-link' aria-label = 'Instagram'>
                                <FaInstagram size = {24} />
                            </a>
                        </div>
                    </div>

                    <div className = 'links'>
                        <h4>Producto</h4>
                        <NavLink to = '/dashboard'>Dashboard</NavLink>
                        <NavLink to = '/recompensas'>Recompensas</NavLink>
                        <NavLink to = '/ranking'>Ranking</NavLink>
                        <NavLink to = "#how-it-works">Cómo Funciona</NavLink>
                    </div>
                    
                    <div className = 'links'>
                        <h4>Compañía</h4>
                        <NavLink to = '#'>Sobre Nosotros</NavLink>
                        <NavLink to = '#'>Blog</NavLink>
                        <NavLink to = '#'>Carreras</NavLink>
                        <NavLink to = '#'>Contacto</NavLink>
                    </div>

                    <div className = 'links'>
                        <h4>Legal</h4>
                        <NavLink to = '#'>Privacidad</NavLink>
                        <NavLink to = '#'>Términos</NavLink>
                        <NavLink to = '#'>Cookies</NavLink>
                        <NavLink to = '#'>Licencias</NavLink>
                    </div>
                </div>

                <div className = 'bottom'>
                    <p>&copy; 2025 Evofy by Banorte. Todos los derechos reservados.</p>

                    <p className = 'powered'>Powered by Smart Cities Initiative</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer;