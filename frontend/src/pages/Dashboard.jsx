import { useState } from 'react';

import './Dashboard.css';

const Dashboard = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('month');

  return (
    <main className = 'dashboard-main'>
      <div className = 'dashboard-container'>
        {/* DASHBOARD HEADER */}
        <div className = 'dashboard-header'>
          <div>
            <h1 className = 'dashboard-title'>Mi Dashboard</h1>

            <p className = 'dashboard-subtitle'>Visualiza tu impacto ambiental y recompensas en tiempo real</p>
          </div>

          <div className = 'period-selector'>
            <button 
              className = {`period-button ${selectedPeriod === 'week' ? 'active' : ''}`}
              onClick = {() => setSelectedPeriod('week')}
            >
              Semana
            </button>

            <button
              className = {`period-button ${selectedPeriod === 'month' ? 'active' : ''}`}
              onClick = {() => setSelectedPeriod('month')}
            >
            Mes
            </button>

            <button
              className = {`period-button ${selectedPeriod === 'year' ? 'active' : ''}`}
              onClick = {() => setSelectedPeriod('year')}
            >
              Año
            </button>
          </div>
        </div>

        <div className = 'dashboard-stats-grid'>
          <div className = 'dashboard-stat-card'>
            <div className = 'dashboard-stat-icon'>🌍</div>
            <div className = 'dashboard-stat-content'>
              <p className = 'dashboard-stat-label'>CO₂ Evitado</p>
              <p className = 'dashboard-stat-value'>45.2 <span className = 'dashboard-stat-unit'>kg</span></p>
              <p className = 'dashboard-stat-change'><span className = 'positive'>↑ 12%</span> vs mes anterior</p>
            </div>
          </div>

          <div className = 'dashboard-stat-card'>
            <div className = 'dashboard-stat-icon'>⭐</div>
            <div className = 'dashboard-stat-content'>
              <p className = 'dashboard-stat-label'>Puntos Totales</p>
              <p className = 'dashboard-stat-value'>3,450 <span className = 'dashboard-stat-unit'>pts</span></p>
              <p className = 'dashboard-stat-change'><span className = 'positive'>↑ 250</span> esta semana</p>
            </div>
          </div>

          <div className = 'dashboard-stat-card'>
            <div className = 'dashboard-stat-icon'>🚴</div>
            <div className = 'dashboard-stat-content'>
              <p className = 'dashboard-stat-label'>Viajes Sostenibles</p>
              <p className = 'dashboard-stat-value'>28 <span className = 'dashboard-stat-unit'>viajes</span></p>
              <p className = 'dashboard-stat-change'><span className = 'positive'>↑ 8</span> este mes</p>
            </div>
          </div>

          <div className = 'dashboard-stat-card'>
            <div className = 'dashboard-stat-icon'>💰</div>
            <div className = 'dashboard-stat-content'>
              <p className = 'dashboard-stat-label'>Cashback Ganado</p>
              <p className = 'dashboard-stat-value'>$1,250 <span className = 'dashboard-stat-unit'>MXN</span></p>
              <p className = 'dashboard-stat-change'><span className = 'positive'>↑ $180</span> este mes</p>
            </div>
          </div>
        </div>

        {/* MAIN CONTENT GRID */}
        <div className = 'dashboard-content-grid'>
          {/* CARBON FOOTPRINT CHART */}
          <div className = 'dashboard-card'>
            <div className = 'dashboard-card-header'>
              <h2 className = 'dashboard-card-title'>Huella de Carbono</h2>

              <span className = 'dashboard-badge'>-23% este mes</span>
            </div>

            <div className = 'dashboard-chart-container'>
              <div className = 'dashboard-chart'>
                <div className = 'dashboard-bar-item' style = {{ height: '60%' }}>
                  <span className = 'dashboard-bar-label'>Ene</span>
                </div>

                <div className = 'dashboard-bar-item' style = {{ height: '45%' }}>
                  <span className = 'dashboard-bar-label'>Feb</span>
                </div>

                <div className = 'dashboard-bar-item' style = {{ height: '70%' }}>
                  <span className = 'dashboard-bar-label'>Mar</span>
                </div>

                <div className = 'dashboard-bar-item' style = {{ height: '35%' }}>
                  <span className = 'dashboard-bar-label'>Abr</span>
                </div>

                <div className = 'dashboard-bar-item' style = {{ height: '50%' }}>
                  <span className = 'dashboard-bar-label'>May</span>
                </div>

                <div className = 'dashboard-bar-item' style = {{ height: '30%' }}>
                  <span className = 'dashboard-bar-label'>Jun</span>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Activities */}
          <div className = 'dashboard-card'>
            <div className = 'dashboard-card-header'>
              <h2 className = 'dashboard-card-title'>Actividad Reciente</h2>
            </div>

            <div className = 'activity-list'>
              <div className = 'activity-item'>
                <div className = 'activity-icon'>🚴</div>
                <div className = 'activity-content'>
                  <p className = 'activity-title'>Viaje en Bicicleta</p>
                  <p className = 'activity-time'>Hace 2 horas</p>
                </div>

                <div className = 'activity-points'>+250 pts</div>
              </div>

              <div className = 'activity-item'>
                <div className = 'activity-icon'>🚇</div>
                <div className = 'activity-content'>
                  <p className = 'activity-title'>Metro - Línea 1</p>
                  <p className = 'activity-time'>Hace 5 horas</p>
                </div>
                
                <div className = 'activity-points'>+150 pts</div>
              </div>

              <div className = 'activity-item'>
                <div className = 'activity-icon'>💧</div>
                <div className = 'activity-content'>
                  <p className = 'activity-title'>Ahorro de Agua</p>
                  <p className = 'activity-time'>Ayer</p>
                </div>
                  
                <div className = 'activity-points'>+100 pts</div>
              </div>

              <div className = 'activity-item'>
                <div className = 'activity-icon'>⚡</div>
                <div className = 'activity-content'>
                  <p className = 'activity-title'>Consumo Eficiente</p>
                  <p className = 'activity-time'>Hace 2 días</p>
                </div>
                  
                <div className = 'activity-points'>+80 pts</div>
              </div>
            </div>
          </div>
        </div>

        {/* Consumption Metrics */}
        <div className = 'dashboard-metrics-grid'>
          <div className = 'dashboard-metric-card'>
            <div className = 'dashboard-metric-header'>
              <span className = 'dashboard-metric-icon'>💧</span>

              <h3 className = 'dashboard-metric-title'>Consumo de Agua</h3>
            </div>

            <div className = 'dashboard-metric-value'>
              145 <span className = 'dashboard-metric-unit'>L/día</span>
            </div>

            <div className = 'dashboard-progress-bar'>
              <div className = 'dashboard-progress-fill' style = {{ width: '65%' }}></div>
            </div>

            <p className = 'dashboard-metric-footer'>
              <span className = 'positive'>-15%</span> vs promedio nacional
            </p>
          </div>

          <div className = 'dashboard-metric-card'>
            <div className = 'dashboard-metric-header'>
              <span className = 'dashboard-metric-icon'>⚡</span>

              <h3 className = 'dashboard-metric-title'>Consumo de Energía</h3>
            </div>

            <div className = 'dashboard-metric-value'>
              145 <span className = 'dashboard-metric-unit'>kWh/día</span>
            </div>

            <div className = 'dashboard-progress-bar'>
              <div className = 'dashboard-progress-fill' style = {{ width: '55%' }}></div>
            </div>
              
            <p className = 'dashboard-metric-footer'>
              <span className = 'positive'>-20%</span> vs promedio nacional
            </p>
          </div>

          <div className = 'dashboard-metric-card'>
            <div className = 'dashboard-metric-header'>
              <span className = 'dashboard-metric-icon'>🗑️</span>

              <h3 className = 'dashboard-metric-title'>Residuos Generados</h3>
            </div>

            <div className = 'dashboard-metric-value'>
              145 <span className = 'dashboard-metric-unit'>kg/día</span>
            </div>

            <div className = 'dashboard-progress-bar'>
              <div className = 'dashboard-progress-fill' style = {{ width: '45%' }}></div>
            </div>
              
            <p className = 'dashboard-metric-footer'>
              <span className = 'positive'>-25%</span> vs promedio nacional
            </p>
          </div>
        </div>

        {/* GOALS */}
        <div className = 'dashboard-card'>
          <div className = 'dashboard-card-header'>
            <h2 className = 'dashboard-card-title'>Metas del Mes</h2>
          </div>

          <div className = 'goals-list'>
            <div className = 'goal-item'>
              <div className = 'goal-info'>
                <p className = 'goal-title'>🚴 20 viajes en bicicleta</p>
                <p className= 'goal-progress'>15 / 20 completados</p>
              </div>

              <div className = 'goal-bar'>
                <div className = 'goal-fill' style = {{ width: '75%' }}></div>
              </div>
            </div>

            <div className = 'goal-item'>
              <div className = 'goal-info'>
                <p className = 'goal-title'>🚇 30 viajes en transporte público</p>
                <p className= 'goal-progress'>28 / 30 completados</p>
              </div>
              <div className = 'goal-bar'>
                <div className = 'goal-fill' style = {{ width: '93%' }}></div>
              </div>
            </div>

            <div className = 'goal-item'>
              <div className = 'goal-info'>
                <p className = 'goal-title'>🌍 Reducir 50kg de CO₂</p>
                <p className= 'goal-progress'>45.2 / 50 kg</p>
              </div>

              <div className = 'goal-bar'>
                <div className = 'goal-fill' style = {{ width: '90%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

export default Dashboard;