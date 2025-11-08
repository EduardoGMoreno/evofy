import { useState } from 'react';

import './Ranking.css';

const Ranking = () => {
  const [selectedCategory, setSelectedCategory] = useState('general');

  const topUsers = [
    {
      rank: 1,
      name: 'María González',
      points: 8450,
      co2Saved: 125.5,
      avatar: '👩',
      badge: '🏆',
      level: 'Evo Master',
    },
    {
      rank: 2,
      name: 'Carlos Ramírez',
      points: 7890,
      co2Saved: 118.2,
      avatar: '👨',
      badge: '🥈',
      level: 'Evo Expert',
    },
    {
      rank: 3,
      name: 'Ana Martínez',
      points: 7320,
      co2Saved: 110.8,
      avatar: '👩',
      badge: '🥉',
      level: 'Evo Expert',
    },
    {
      rank: 4,
      name: 'Luis Hernández',
      points: 6850,
      co2Saved: 98.5,
      avatar: '👨',
      badge: '⭐',
      level: 'Evo Pro',
    },
    {
      rank: 5,
      name: 'Sofia López',
      points: 6420,
      co2Saved: 92.3,
      avatar: '👩',
      badge: '⭐',
      level: 'Evo Pro',
    },
    {
      rank: 6,
      name: 'Diego Torres',
      points: 5980,
      co2Saved: 85.7,
      avatar: '👨',
      badge: '⭐',
      level: 'Evo Pro',
    },
    {
      rank: 7,
      name: 'Valentina Cruz',
      points: 5540,
      co2Saved: 79.2,
      avatar: '👩',
      badge: '⭐',
      level: 'Evo Enthusiast',
    },
    {
      rank: 8,
      name: 'Miguel Ángel',
      points: 5120,
      co2Saved: 73.8,
      avatar: '👨',
      badge: '⭐',
      level: 'Evo Enthusiast',
    },
  ]
  
  return (
    <main className = 'ranking-main'>
      <div className = 'ranking-container'>
        {/* Header */}
        <div className = 'ranking-header'>
          <h1 className = 'ranking-title'>Ranking de Ciudadanos</h1>
          <p className = 'ranking-subtitle'>
            Compite con otros usuarios y sube en el ranking por tus hábitos sostenibles
          </p>
        </div>

        {/* CATEGORY SELECTOR */}
        <div className = 'category-selector'>
          <button
            className={`category-button ${selectedCategory === 'general' ? 'active' : ''}`}
            onClick={() => setSelectedCategory('general')}
          >
            🏆 General
          </button>
          <button
            className={`category-button ${selectedCategory === 'transport' ? 'active' : ''}`}
            onClick={() => setSelectedCategory('transport')}
          >
            🚴 Transporte
          </button>
          <button
            className={`category-button ${selectedCategory === 'consumption' ? 'active' : ''}`}
            onClick={() => setSelectedCategory('consumption')}
          >
            💧 Consumo
          </button>
          <button
            className={`category-button ${selectedCategory === 'monthly' ? 'active' : ''}`}
            onClick={() => setSelectedCategory('monthly')}
          >
            📅 Este Mes
          </button>
        </div>

        {/* POSITION */}
        <div className = 'position'>
          <div className = 'position-card'>
            <div className = 'position-badge'>Tu Posición</div>
            <div className = 'position-content'>
              <div className = 'position-rank'>#42</div>
              <div className = 'position-info'>
                <p className = 'position-name'>Tu Perfil</p>
                <p className = 'position-level'>Eco Enthusiast</p>
              </div>

              <div className = 'position-stats'>
                <div className = 'position-stat'>
                  <span className = 'position-value'>3,450</span>
                  <span className = 'position-label'>puntos</span>
                </div>
                <div className = 'position-stat'>
                  <span className = 'position-value'>45.2</span>
                  <span className = 'position-label'>kg CO₂</span>
                </div>
              </div>
            </div>

            <div className = 'position-progress'>
              <p className = 'position-progress-label'>Progreso al siguiente nivel</p>
              <div className = 'position-progress-bar'>
                <div className = 'position-progress-fill' style = {{ width: '68%' }}></div>
              </div>
              <p className = 'position-progress-text'>680 puntos para Eco Pro</p>
            </div>
          </div>
        </div>

        {/* TOP 3 PODIUM */}
        <div className = 'podium'>
          <div className = 'podium-item' style = {{ order: 2 }}>
            <div className = 'podium-avatar'>{topUsers[1].avatar}</div>
            <div className = 'podium-badge'>{topUsers[1].badge}</div>
            <p className = 'podium-name'>{topUsers[1].name}</p>
            <p className = 'podium-points'>{topUsers[1].points.toLocaleString()} pts</p>
            <div className = 'podium-rank'>2</div>
          </div>

          <div className = 'podium-item' style = {{ order: 1 }}>
            <div className = 'podium-avatar'>{topUsers[0].avatar}</div>
            <div className = 'podium-badge'>{topUsers[0].badge}</div>
            <p className = 'podium-name'>{topUsers[0].name}</p>
            <p className = 'podium-points'>{topUsers[0].points.toLocaleString()} pts</p>
            <div className = 'podium-rank first'>1</div>
          </div>

          <div className = 'podium-item' style = {{ order: 3 }}>
            <div className = 'podium-avatar'>{topUsers[2].avatar}</div>
            <div className = 'podium-badge'>{topUsers[2].badge}</div>
            <p className = 'podium-name'>{topUsers[2].name}</p>
            <p className = 'podium-points'>{topUsers[2].points.toLocaleString()} pts</p>
            <div className = 'podium-rank'>3</div>
          </div>
        </div>

        {/* RANKING LIST */}
        <div className = 'ranking-list'>
          <div className = 'list-header'>
            <span>Posición</span>
            <span>Usuario</span>
            <span>Puntos</span>
            <span>CO₂ Evitado</span>
          </div>
          {topUsers.map((user) => (
            <div key = {user.rank} className = 'ranking-item'>
              <div className = 'ranking-column'>
                <span className = 'ranking-number'>#{user.rank}</span>
              </div>
              <div className = 'user-column'>
                <div className = 'user-avatar'>{user.avatar}</div>
                <div className = 'user-info'>
                  <p className = 'user-name'>{user.name}</p>
                  <p className = 'user-level'>{user.level}</p>
                </div>
              </div>
              <div className = 'points-column'>
                <span className= 'points'>{user.points.toLocaleString()}</span>
                <span className= 'points-label'>puntos</span>
              </div>
              <div className = 'co2-column'>
                <span className = 'co2-value'>{user.co2Saved}</span>
                <span className = 'co2-label'>kg CO₂</span>
              </div>
            </div>
          ))}
        </div>

        {/* ACHIEVEMENTS SECTION */}
        <div className = 'achievements-section'>
          <h2 className = 'achievements-section-title'>Logros Disponibles</h2>
          <div className = 'achievements-grid'>
            <div className = 'achievement-card'>
              <div className = 'achievement-icon'>🚴</div>
              <h3 className = 'achievement-title'>Ciclista Urbano</h3>
              <p className = 'achievement-description'>Completa 50 viajes en bicicleta</p>
              <div className = 'achievement-progress'>
                <div className = 'achievement-bar'>
                  <div className = 'achievement-fill' style = {{ width: '60%' }}></div>
                </div>
                <span className = 'achievement-text'>30/50</span>
              </div>
            </div>

            <div className = 'achievement-card'>
              <div className = 'achievement-icon'>🌍</div>
              <h3 className = 'achievement-title'>Guardián del Planeta</h3>
              <p className = 'achievement-description'>Evita 100kg de CO₂</p>
              <div className = 'achievement-progress'>
                <div className = 'achievement-bar'>
                  <div className = 'achievement-fill' style = {{ width: '45%' }}></div>
                </div>
                <span className = 'achievement-text'>45.2/100</span>
              </div>
            </div>

            <div className = 'achievement-card'>
              <div className = 'achievement-icon'>⭐</div>
              <h3 className = 'achievement-title'>Coleccionista</h3>
              <p className = 'achievement-description'>Acumula 5,000 puntos</p>
              <div className = 'achievement-progress'>
                <div className = 'achievement-bar'>
                  <div className = 'achievement-fill' style = {{ width: '69%' }}></div>
                </div>
                <span className = 'achievement-text'>3,450/5,000</span>
              </div>
            </div>

            <div className = 'achievement-card'>
              <div className = 'achievement-icon'>🏆</div>
              <h3 className = 'achievement-title'>Top 10</h3>
              <p className = 'achievement-description'>Entra al top 10 del ranking</p>
              <div className = 'achievement-progress'>
                <div className = 'achievement-bar'>
                  <div className = 'achievement-fill' style = {{ width: '0%' }}></div>
                </div>
                <span className = 'achievement-text'>Bloqueado</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

export default Ranking;