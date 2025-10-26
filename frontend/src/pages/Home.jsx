import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import './Home.css';

const API = "http://localhost:3000";

const Home = () => {
  const authed = !!localStorage.getItem("token");

  // Estado solo cuando hay sesión
  const [data, setData] = useState(null); // { score, apr, deltas:{ co2, water, spendGreen } }
  const [err, setErr] = useState("");

  useEffect(() => {
    if (!authed) return;
    const t = localStorage.getItem("token");
    fetch(`${API}/score`, { headers: { Authorization: `Bearer ${t}` } })
      .then(async r => (r.ok ? r.json() : Promise.reject(await r.text())))
      .then(setData)
      .catch(() => setErr("No se pudo cargar tu score"));
  }, [authed]);

  // ----------- VISTA AUTENTICADA (con datos) -----------
  if (authed) {
    const score = data?.score ?? 0;
    const apr = data?.apr ?? 0;
    const co2 = data?.deltas?.co2 ?? 0;
    const spendPct = Math.round((data?.deltas?.spendGreen ?? 0) * 100);
    const progressWidth = `${Math.min(100, Math.max(0, spendPct))}%`;
    const me = (() => { try { return JSON.parse(localStorage.getItem("me")); } catch { return null; } })();

    return (
      <main className='home-main'>
        <section className='hero-section'>
          <div className='hero-content'>
            <div className='hero-text'>
              <span className='hero-badge'>⚡ Evofy by Banorte</span>

              <h1 className='hero-title'>
                Hola{me?.name ? `, ${me.name}` : ""}. <span className='highlight'>Este es tu inicio</span>
              </h1>

              <p className='hero-description'>
                Tu impacto se actualiza en tiempo real. Revisa tu score y ve cómo tus acciones están reduciendo tu huella.
              </p>

              <div className='hero-buttons'>
                <NavLink to='/dashboard'>
                  <button className='btn-primary'>Ir a mi Dashboard</button>
                </NavLink>

                <NavLink to='/recompensas'>
                  <button className='btn-secondary'>Ver Recompensas</button>
                </NavLink>
              </div>

              {/* KPIs rápidos del usuario */}
              <div className='hero-stats'>
                <div className='stat-item'>
                  <span className='stat-number'>{score}</span>
                  <span className='stat-label'>Impact Score</span>
                </div>

                <div className='stat-item'>
                  <span className='stat-number'>{apr}%</span>
                  <span className='stat-label'>APR Actual</span>
                </div>

                <div className='stat-item'>
                  <span className='stat-number'>{co2} kg</span>
                  <span className='stat-label'>CO₂ Ahorrado</span>
                </div>
              </div>

              {err && (
                <div style={{ marginTop: 12, color: '#b30000' }}>{err}</div>
              )}
            </div>

            {/* Tarjetas a la derecha con los datos reales */}
            <div className='hero-image'>
              <div className='floating-card'>
                <div className='card-header'>
                  <div className='card-icon'>🚴</div>
                  <span>Actividad Reciente</span>
                </div>

                <div className='card-metric'>
                  <span className='metric-value'>+{score}</span>
                  <span className='metric-label'>puntos</span>
                </div>

                <div className='card-footer'>
                  <span>-{co2} kg CO₂</span>
                  <span className='success'>✓ Registrado</span>
                </div>
              </div>

              <div className='floating-card' style={{ animationDelay: '0.5s' }}>
                <div className='card-header'>
                  <div className='card-icon'>🌎</div>
                  <span>Gasto “verde”</span>
                </div>

                <div className='card-metric'>
                  <span className='metric-value'>-{spendPct}%</span>
                  <span className='metric-label'>este mes</span>
                </div>

                <div className='progress-bar'>
                  <div className='progress-fill' style={{ width: progressWidth }}></div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    );
  }

  // ----------- VISTA PÚBLICA (landing de muestra tal cual) -----------
  return (
    <main className='home-main'>
      {/* HERO SECTION */}
      <section className='hero-section'>
        <div className='hero-content'>
          <div className='hero-text'>
            <span className='hero-badge'>⚡ Evofy by Banorte</span>

            <h1 className='hero-title'>
              Transforma tus hábitos, <span className='highlight'>transforma tu ciudad</span>
            </h1>

            <p className='hero-description'>
              Gana recompensas por usar transporte público, bicicleta y consumir de manera responsable.
              Visualiza tu huella de carbono y compite con otros ciudadanos por un futuro más sostenibles.
            </p>

            <div className='hero-buttons'>
              <NavLink to='/signup'>
                <button className='btn-primary'>Comenzar Ahora</button>
              </NavLink>

              {/* Usa ancla HTML para que baje a la sección */}
              <a href='#how-it-works'>
                <button className='btn-secondary'>Cómo Funciona</button>
              </a>
            </div>

            <div className='hero-stats'>
              <div className='stat-item'>
                <span className='stat-number'>15K+</span>
                <span className='stat-label'>Usuarios Activos</span>
              </div>

              <div className='stat-item'>
                <span className='stat-number'>2.5M kg</span>
                <span className='stat-label'>C0₂ Evitado</span>
              </div>

              <div className='stat-item'>
                <span className='stat-number'>$500K</span>
                <span className='stat-label'>En Recompensas</span>
              </div>
            </div>
          </div>

          <div className='hero-image'>
            <div className='floating-card'>
              <div className='card-header'>
                <div className='card-icon'>🚴</div>
                <span>Viaje en Bicicleta</span>
              </div>

              <div className='card-metric'>
                <span className='metric-value'>+250</span>
                <span className='metric-label'>puntos</span>
              </div>

              <div className='card-footer'>
                <span>-2.5 kg CO₂</span>
                <span className='success'>✓ Completado</span>
              </div>
            </div>

            <div className='floating-card' style={{ animationDelay: '0.5s' }}>
              <div className='card-header'>
                <div className='card-icon'>🌎</div>
                <span>Huella de Carbono</span>
              </div>

              <div className='card-metric'>
                <span className='metric-value'>-15%</span>
                <span className='metric-label'>este mes</span>
              </div>

              <div className='progress-bar'>
                <div className='progress-fill' style={{ width: '65%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className='features-section' id='how-it-works'>
        <div className='features-container'>
          <div className='section-header'>
            <h2>¿Cómo Funciona?</h2>
            <p>Tres simples pasos para comenzar a ganar recompensas por tus hábitos sostenibles.</p>
          </div>

          <div className='features-grid'>
            <div className='feature-card'>
              <div className='feature-icon'></div>
              <h3>1. Regístrate</h3>
              <p>
                Crea tu cuenta gratuita y conecta tu tarjeta Banorte para
                comenzar a rastrear tus transacciones sostenibles.
              </p>
            </div>

            <div className='feature-card'>
              <div className='feature-icon'></div>
              <h3>2. Actúa Sostenible</h3>
              <p>
                Usa transporte público, bicicleta, reduce tu consumo
                de agua y energía. Cada acción cuenta.
              </p>
            </div>

            <div className='feature-card'>
              <div className='feature-icon'></div>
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
      <section className='impact-section'>
        <div className='container'>
          <div className='impact-grid'>
            <div className='impact-content'>
              <h2>Tu Impacto en Tiempo Real</h2>

              <p>
                Visualiza cómo tus decisiones diarias contribuyen a
                un futuro más sostenible. Cada viaje, cada compra,
                cada acción cuenta.
              </p>

              <ul className='impact-list'>
                <li><span>Seguimiento automático de transporte</span></li>
                <li><span>Cálculo preciso de huella de carbono</span></li>
                <li><span>Comparación con otros ciudadanos</span></li>
                <li><span>Recompensas instantáneas</span></li>
              </ul>

              <NavLink to='/dashboard'>
                <button className='impact-button'>Ver Dashboard</button>
              </NavLink>
            </div>

            <div className='impact-visual'>
              <div className='metric-card'>
                <div className='metric-header'>
                  <span className='metric-title'>Emisiones Mensuales</span>
                  <span className='metric-trend'>-23% ↓</span>
                </div>

                <div className='chart'>
                  <div className='bar-item' style={{ height: '60%' }}></div>
                  <div className='bar-item' style={{ height: '45%' }}></div>
                  <div className='bar-item' style={{ height: '70%' }}></div>
                  <div className='bar-item' style={{ height: '35%' }}></div>
                  <div className='bar-item' style={{ height: '50%' }}></div>
                  <div className='bar-item' style={{ height: '30%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className='cta-section'>
        <div className='cta-content'>
          <h2>¿Listo para hacer la diferencia?</h2>
          <p>Únete a miles de ciudadanos que ya están transformando sus ciudades</p>
          <NavLink to='/signup'>
            <button className='cta-button'>Crear Cuenta Gratis</button>
          </NavLink>
        </div>
      </section>
    </main>
  );
};

export default Home;