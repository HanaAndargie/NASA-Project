import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Switch, Route } from 'react-router-dom';
import './App.css';

const API_URL = 'http://localhost:8000/v1';

// Modern NASA Mission Control Interface
function App() {
  const [planets, setPlanets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState('launch');

  useEffect(() => {
    fetchPlanets();
  }, []);

  const fetchPlanets = async () => {
    try {
      const response = await fetch(`${API_URL}/planets`);
      if (!response.ok) throw new Error('Failed to fetch planets');
      const data = await response.json();
      setPlanets(data);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching planets:', err);
      setLoading(false);
    }
  };

  const Navigation = () => (
    <nav className="nav">
      <div className="nav-brand">
        <div className="logo">🚀</div>
        <h1>NASA Mission Control</h1>
      </div>
      <div className="nav-links">
        <button 
          className={currentPage === 'launch' ? 'nav-link active' : 'nav-link'}
          onClick={() => setCurrentPage('launch')}
        >
          Launch Mission ✓
        </button>
        <button 
          className={currentPage === 'upcoming' ? 'nav-link active' : 'nav-link'}
          onClick={() => setCurrentPage('upcoming')}
        >
          Upcoming Missions
        </button>
        <button 
          className={currentPage === 'history' ? 'nav-link active' : 'nav-link'}
          onClick={() => setCurrentPage('history')}
        >
          Mission History
        </button>
      </div>
    </nav>
  );

  const LaunchPage = () => (
    <div className="page">
      <div className="mission-card">
        <h2>Schedule Mission Launch</h2>
        <p>Schedule a mission launch for interstellar travel to one of the Kepler Exoplanets.</p>
        
        <div className="criteria">
          <p>Only confirmed planets matching the following criteria are available:</p>
          <ul>
            <li>Planetary radius &lt; 1.6 times Earth's radius</li>
            <li>Effective stellar flux &gt; 0.36 times Earth's value and &lt; 1.11 times Earth's value</li>
          </ul>
        </div>

        <form className="mission-form">
          <div className="form-row">
            <div className="form-group">
              <label>Launch Date</label>
              <input type="date" defaultValue={new Date().toISOString().split('T')[0]} />
            </div>
            <div className="form-group">
              <label>Mission Name</label>
              <input type="text" placeholder="Enter mission name" />
            </div>
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label>Rocket Type</label>
              <input type="text" defaultValue="Explorer IS1" />
            </div>
            <div className="form-group">
              <label>Destination Exoplanet</label>
              <select>
                <option value="">Select a planet...</option>
                {planets.map((planet, index) => (
                  <option key={index} value={planet.keplerName}>
                    {planet.keplerName}
                  </option>
                ))}
              </select>
            </div>
          </div>
          
          <button type="submit" className="launch-btn">
            🚀 Launch Mission ✓
          </button>
        </form>
      </div>
    </div>
  );

  const UpcomingPage = () => (
    <div className="page">
      <div className="mission-card">
        <h2>Upcoming Missions</h2>
        <p>Upcoming missions including both SpaceX launches and newly scheduled Zero to Mastery rockets.</p>
        <div className="warning">⚠️ Warning! Clicking on the ✖ aborts the mission.</div>
        
        <div className="missions-table">
          <table>
            <thead>
              <tr>
                <th></th>
                <th>No.</th>
                <th>Date</th>
                <th>Mission</th>
                <th>Rocket</th>
                <th>Destination</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><button className="abort-btn">✖</button></td>
                <td>100</td>
                <td>Dec 25, 2024</td>
                <td>Kepler-452b Exploration</td>
                <td>Explorer IS1</td>
                <td>Kepler-452b</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const HistoryPage = () => (
    <div className="page">
      <div className="mission-card">
        <h2>Mission History</h2>
        <p>History of mission launches including SpaceX launches starting from the year 2006.</p>
        
        <div className="missions-table">
          <table>
            <thead>
              <tr>
                <th></th>
                <th>No.</th>
                <th>Date</th>
                <th>Mission</th>
                <th>Rocket</th>
                <th>Customers</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><span className="status success">█</span></td>
                <td>99</td>
                <td>Dec 20, 2024</td>
                <td>Kepler-1652b Survey</td>
                <td>Falcon Heavy</td>
                <td>NASA, SpaceX</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="app">
        <div className="loading-screen">
          <div className="loading-spinner"></div>
          <h2>Loading NASA Mission Control...</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <Navigation />
      <main className="main">
        {currentPage === 'launch' && <LaunchPage />}
        {currentPage === 'upcoming' && <UpcomingPage />}
        {currentPage === 'history' && <HistoryPage />}
      </main>
      <footer className="footer">
        <p>This is not an official site and is not affiliated with NASA or SpaceX in any way. For educational purposes only.</p>
      </footer>
    </div>
  );
}

export default App;