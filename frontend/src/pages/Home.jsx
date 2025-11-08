import { Link, NavLink } from 'react-router-dom';
import { FaArrowRight, FaPlus, FaCheckCircle, FaBolt, FaHammer } from 'react-icons/fa';

import './Home.css';

const Home = () => {
    return (
        <main className = 'home-main'>
            {/* HERO SECTION */}
            <section className = 'hero-section'>
                <div className = 'hero-content'>
                    <div className = 'hero-text'>
                        <span className = 'hero-badge'>⚡ Evofy by Banorte</span>

                        <h1 className = 'hero-title'>
                            Transforma tus hábitos, <span className = 'highlight'>transforma tu ciudad</span>
                        </h1>

                        <p className = 'hero-description'>
                            Gana recompensas por usar transporte público, bicicleta y consumir de manera responsable.
                            Visualiza tu huella de carbono y compite con otros ciudadanos por un futuro más sostenibles.
                        </p>

                        <div className = 'hero-buttons'>
                            <NavLink to = '/signup'>
                                <button className = 'btn-primary'>Comenzar Ahora
                                   <FaArrowRight size = {18} /> 
                                </button>
                            </NavLink>

                            <Link href = '#how-it-works'>
                                <button className = 'btn-secondary'>Cómo Funciona</button>
                            </Link>
                        </div>

                        <div className = 'hero-stats'>
                            <div className = 'stat-item'>
                                <span className = 'stat-number'>15K+</span>
                                <span className = 'stat-label'>Usuarios Activos</span>
                            </div>
                            
                            <div className = 'stat-item'>
                                <span className = 'stat-number'>2.5M kg</span>
                                <span className = 'stat-label'>C0₂ Evitado</span>
                            </div>

                            <div className = 'stat-item'>
                                <span className = 'stat-number'>$500K</span>
                                <span className = 'stat-label'>En Recompensas</span>
                            </div>
                        </div>
                    </div>

                    <div className = 'hero-image'>
                        <div className = 'floating-card'>
                            <div className = 'card-header'>
                                <div className = 'card-icon'>🚴</div>

                                <span>Viaje en Bicicleta</span>
                            </div>

                            <div className = 'card-metric'>
                                <span className = 'metric-value'>+250</span>
                                <span className = 'metric-label'>puntos</span>
                            </div>

                            <div className = 'card-footer'>
                                <span>-2.5 kg CO₂</span>
                                <span className = 'success'>✓ Completado</span>
                            </div>
                        </div>

                        <div className = 'floating-card' style = {{animationDelay: '0.5s'}}>
                            <div className = 'card-header'>
                                <div className = 'card-icon'>🌎</div>

                                <span>Huella de Carbono</span>
                            </div>

                            <div className = 'card-metric'>
                                <span className = 'metric-value'>-15%</span>
                                <span className = 'metric-label'>este mes</span>
                            </div>

                            <div className = 'progress-bar'>
                                <div className = 'progress-fill' style = {{width: '65%'}}></div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FEATURES SECTION */}
            <section className = 'features-section' id = '#how-it-works'>
                <div className = 'features-container'>
                    <div className = 'section-header'>
                        <h2>¿Cómo Funciona?</h2>

                        <p>Tres simples pasos para comenzar a ganar recompensas por tus hábitos sostenibles.</p>
                    </div>

                    <div className = 'features-grid'>
                        <div className = 'feature-card'>
                            <div className = 'feature-icon'>
                                <div
                                    style = {{
                                        background: 'rgba(236, 0, 41, 0.1)',
                                        borderRadius: '50%',
                                        width: '64px',
                                        height: '64px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                    }}
                                >
                                    <FaPlus size = {32} color = '#eb0029' />
                                </div>
                            </div>

                            <h3>1. Regístrate</h3>

                            <p>
                                Crea tu cuenta gratuita y conecta tu tarjeta Banorte para
                                comenzar a rastrear tus transacciones sostenibles.
                            </p>
                        </div>

                        <div className = 'feature-card'>
                            <div className = 'feature-icon'>
                                <div
                                    style = {{
                                        background: 'rgba(16, 185, 129, 0.1)',
                                        borderRadius: '50%',
                                        width: '64px',
                                        height: '64px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                    }}
                                >
                                    <FaCheckCircle size = {32} color = '#6cc04a' />
                                </div>
                            </div>

                            <h3>2. Actúa Sostenible</h3>

                            <p>
                                Usa transporte público, bicicleta, reduce tu consumo
                                de agua y energía. Cada acción cuenta.
                            </p>
                        </div>

                        {/*
                        <div className = 'feature-card'>
                            <div className = 'feature-icon'>
                                <div
                                    style = {{
                                        background: 'rgba(16, 78, 185, 0.1)',
                                        borderRadius: '50%',
                                        width: '64px',
                                        height: '64px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                    }}
                                >
                                    <FaHammer size = {32} color = '#0067ff' />
                                </div>
                            </div>

                            <h3>4. Ferretería Abrinal</h3>

                            <p>
                                Crea tu cuenta gratuita y conecta tu tarjeta Banorte para
                                comenzar a rastrear tus transacciones sostenibles.
                            </p>
                        </div>
                        */}
                        
                        <div className = 'feature-card'>
                            <div className = 'feature-icon'>
                                <div
                                    style = {{
                                        background: 'rgba(245, 158, 11, 0.1)',
                                        borderRadius: '50%',
                                        width: '64px',
                                        height: '64px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                    }}
                                >
                                    <FaBolt size = {32} color = '#ffa400' />
                                </div>
                            </div>

                            <h3>3. Gana Recompensas</h3>

                            <p>
                                Acumula puntos y canjéalos por cashback, descuentos
                                y beneficios exclusivos en comercios aliados.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* IMPACT SECTION */}
            <section className = 'impact-section'>
                <div className = 'container'>
                    <div className = 'impact-grid'>
                        <div className = 'impact-content'>
                            <h2>Tu Impacto en Tiempo Real</h2>

                            <p>
                                Visualiza cómo tus decisiones diarias contribuyen a
                                un futuro más sostenible. Cada viaje, cada compra,
                                cada acción cuenta.
                            </p>

                            <ul className = 'impact-list'>
                                <li>
                                    <FaCheckCircle size = {24} color = '#6cc04a' />
                                    <span>Seguimiento automático de transporte</span>
                                </li>

                                <li>
                                    <FaCheckCircle size = {24} color = '#6cc04a' />
                                    <span>Cálculo preciso de huella de carbono</span>
                                </li>

                                <li>
                                    <FaCheckCircle size = {24} color = '#6cc04a' />
                                    <span>Comparación con otros ciudadanos</span>
                                </li>

                                <li>
                                    <FaCheckCircle size = {24} color = '#6cc04a' />
                                    <span>Recompensas instantáneas</span>
                                </li>
                            </ul>

                            <NavLink to = '/dashboard'>
                                <button className = 'impact-button'>Ver Dashboard</button>
                            </NavLink>
                        </div>

                        <div className = 'impact-visual'>
                            <div className = 'metric-card'>
                                <div className = 'metric-header'>
                                    <span className = 'metric-title'>Emisiones Mensuales</span>
                                    <span className = 'metric-trend'>-23% ↓</span>
                                </div>

                                <div className = 'chart'>
                                    <div className = 'bar-item' style = {{height: '60%'}}></div>
                                    <div className = 'bar-item' style = {{height: '45%'}}></div>
                                    <div className = 'bar-item' style = {{height: '70%'}}></div>
                                    <div className = 'bar-item' style = {{height: '35%'}}></div>
                                    <div className = 'bar-item' style = {{height: '50%'}}></div>
                                    <div className = 'bar-item' style = {{height: '30%'}}></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA SECTION */}
            <section className = 'home-cta-section'>
                <div className = 'home-cta-content'>
                    <h2>¿Listo para hacer la diferencia?</h2>

                    <p>Únete a miles de ciudadanos que ya están transformando sus ciudades</p>

                    <NavLink to = '/signup'>
                        <button className = 'home-cta-button'>Crear Cuenta Gratis</button>
                    </NavLink>
                </div>
            </section>
        </main>
    )
}

export default Home;