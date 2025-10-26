import { useState } from 'react';

import './Recompensas.css';

const Recompensas = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const rewards = [
    {
      id: 1,
      title: 'Cashback 10%',
      description: '10% de cashback en tu próxima compra en comercios aliados',
      points: 500,
      category: 'cashback',
      icon: '💰',
      available: true,
    },
    {
      id: 2,
      title: 'Viaje Gratis en Metro',
      description: 'Un viaje gratis en cualquier línea del metro',
      points: 200,
      category: 'transport',
      icon: '🚇',
      available: true,
    },
    {
      id: 3,
      title: 'Descuento Starbucks',
      description: '20% de descuento en Starbucks',
      points: 300,
      category: 'food',
      icon: '☕',
      available: true,
    },
    {
      id: 4,
      title: 'Cashback 20%',
      description: '20% de cashback en tu próxima compra',
      points: 1000,
      category: 'cashback',
      icon: '💵',
      available: true,
    },
    {
      id: 5,
      title: 'Pase Mensual Ecobici',
      description: 'Pase mensual gratis para Ecobici',
      points: 800,
      category: 'transport',
      icon: '🚴',
      available: true,
    },
    {
      id: 6,
      title: 'Descuento Cine',
      description: '2x1 en boletos de cine',
      points: 400,
      category: 'entertainment',
      icon: '🎬',
      available: true,
    },
    {
      id: 7,
      title: 'Descuento Restaurantes',
      description: '15% en restaurantes sustentables',
      points: 350,
      category: 'food',
      icon: '🍽️',
      available: true,
    },
    {
      id: 8,
      title: 'Tarjeta Regalo Amazon',
      description: '$500 MXN en tarjeta de regalo',
      points: 2500,
      category: 'shopping',
      icon: '🎁',
      available: false,
    },
  ]

  const filteredRewards = selectedCategory === 'all' ? rewards : rewards.filter((r) => r.category === selectedCategory);

  return (
    <main className = 'rewards-main'>
      <div className = 'rewards-container'>
        {/* HEADER */}
        <div className = 'rewards-header'>
          <h1 className = 'rewards-title'>Recompensas</h1>

          <p className = 'rewards-subtitle'>Canjea tus puntos por increíbles beneficios y descuentos</p>
        </div>

        {/* POINTS BALANCE */}
        <div className = 'balance-card'>
          <div className = 'balance-content'>
            <div className = 'balance-icon'>⭐</div>
            <div className = 'balance-info'>
              <p className = 'balance-label'>Tus Puntos Disponibles</p>
              <p className = 'balance-value'>3,450</p>
            </div>
          </div>
          <div className = 'balance-actions'>
            <button className = 'history-button'>Ver Historial</button>
          </div>
        </div>

        {/* CATEGORY FILTER */}
        <div className = 'category-filter'>
          <button
            className = {`filter-button ${selectedCategory === 'all' ? 'active': ''}`}
            onClick = {() => setSelectedCategory('all')}
          >
            Todas
          </button>

          <button
            className={`filter-button ${selectedCategory === "cashback" ? 'active' : ""}`}
            onClick={() => setSelectedCategory("cashback")}
          >
            💰 Cashback
          </button>

          <button
            className={`filter-button ${selectedCategory === 'transport' ? 'active' : ''}`}
            onClick={() => setSelectedCategory('transport')}
          >
            🚇 Transporte
          </button>

          <button
            className={`filter-button ${selectedCategory === 'food' ? 'active' : ''}`}
            onClick={() => setSelectedCategory('food')}
          >
            🍽️ Comida
          </button>

          <button
            className = {`filter-button ${selectedCategory === 'entertainment' ? 'active' : ''}`}
            onClick = {() => setSelectedCategory('entertainment')}
          >
            🎬 Entretenimiento
          </button>

          <button
            className = {`filter-button ${selectedCategory === 'shopping' ? 'active' : ''}`}
            onClick = {() => setSelectedCategory('shopping')}
          >
            🛍️ Compras
          </button>
        </div>

        {/* Rewards Grid */}
        <div className = 'rewards-grid'>
          {filteredRewards.map((reward) => (
            <div key = {reward.id} className = {`reward-card ${!reward.available ? 'unavailable' : ''}`}>
              <div className = 'reward-icon'>{reward.icon}</div>
              <div className = 'reward-content'>
                <h3 className = 'reward-title'>{reward.title}</h3>
                <p className = 'reward-description'>{reward.description}</p>
                <div className = 'reward-footer'>
                  <div className = 'reward-points'>
                    <span className = 'reward-value'>{reward.points}</span>
                    <span className = 'reward-label'>puntos</span>
                  </div>
                  <button className = 'redeem-button' disabled = {!reward.available}>
                    {reward.available ? 'Canjear' : 'No Disponible'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* How it Works */}
        <div className = 'how-it-works'>
          <h2 className = 'rewards-section-title'>¿Cómo Funciona?</h2>
          <div className = 'steps-grid'>
            <div className = 'step-card'>
              <div className = 'step-number'>1</div>
              <h3 className = 'step-title'>Acumula Puntos</h3>
              <p className = 'step-description'>
                Gana puntos por cada acción sostenible: usar transporte público, bicicleta, reducir consumo de agua y
                energía.
              </p>
            </div>
            <div className = 'step-card'>
              <div className = 'step-number'>2</div>
              <h3 className = 'step-title'>Elige tu Recompensa</h3>
              <p className = 'step-description'>
                Explora nuestro catálogo de recompensas y elige la que más te guste según tus puntos disponibles.
              </p>
            </div>
            <div className = 'step-card'>
              <div className = 'step-number'>3</div>
              <h3 className = 'step-title'>Canjea y Disfruta</h3>
              <p className = 'step-description'>
                Canjea tus puntos y recibe tu recompensa instantáneamente en tu app o correo electrónico.
              </p>
            </div>
          </div>
        </div>

        {/* PARTNERS SECTION */}
        <div className = 'partners-section'>
          <h2 className = 'rewards-section-title'>Nuestros Aliados</h2>
          <p className = 'partners-subtitle'>Empresas comprometidas con la sustentabilidad</p>
          <div className = 'partners-grid'>
            <div className = 'partner-card'>
              <div className = 'partner-logo'>🚇</div>
              <p className = 'partner-name'>Metro CDMX</p>
            </div>
            <div className = 'partner-card'>
              <div className = 'partner-logo'>🚴</div>
              <p className = 'partner-name'>Ecobici</p>
            </div>
            <div className = 'partner-card'>
               <div className = 'partner-logo'>☕</div>
              <p className = 'partner-name'>Starbucks</p>
            </div>
            <div className = 'partner-card'>
              <div className = 'partner-logo'>🎬</div>
              <p className = 'partner-name'>Cinépolis</p>
            </div>
            <div className = 'partner-card'>
              <div className = 'partner-logo'>🛍️</div>
              <p className = 'partner-name'>Liverpool</p>
            </div>
            <div className = 'partner-card'>
              <div className = 'partner-logo'>🍽️</div>
              <p className = 'partner-names'>Restaurantes Verdes</p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className = 'rewards-cta-section'>
          <h2 className = 'rewards-cta-title'>¿Quieres más puntos?</h2>
          <p className = 'rewards-cta-description'>
            Completa tus metas diarias y semanales para ganar puntos extra y desbloquear recompensas exclusivas
          </p>
          <button className = 'rewards-cta-button'>Ver Mis Metas</button>
        </div>
      </div>
    </main>
  )
}

export default Recompensas;