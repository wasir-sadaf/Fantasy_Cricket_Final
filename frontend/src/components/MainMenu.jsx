import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './MainMenu.css';

function MainMenu({ user }) {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    overallPoints: 0,
    overallRank: 0,
    totalUsers: 0,
    gameweekPoints: 0,
    leaguesJoined: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const storedUser = JSON.parse(localStorage.getItem('fantasyUser'));
        if (!storedUser) return;

        const res = await fetch(`http://localhost:3000/api/user/${storedUser.user_id}/stats`);
        if (!res.ok) throw new Error('Failed to fetch stats');

        const data = await res.json();
        setStats({
          overallPoints: data.overallPoints,
          overallRank: data.overallRank,
          totalUsers: data.totalUsers,
          gameweekPoints: data.gameweekPoints,
          leaguesJoined: data.leaguesJoined
        });
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) return <div className="loading">Loading stats...</div>;

  return (
    <div className="main-menu-container">
      <div className="welcome-section">
        <h1>Welcome back, {user?.name || 'Player'}! 🏏</h1>
        <p className="welcome-subtitle">Ready to dominate the fantasy cricket world?</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card primary">
          <div className="stat-icon">⭐</div>
          <div className="stat-content">
            <div className="stat-value">{stats.overallPoints}</div>
            <div className="stat-label">Overall Points</div>
          </div>
        </div>

        <div className="stat-card success">
          <div className="stat-icon">🏆</div>
          <div className="stat-content">
            <div className="stat-value">#{stats.overallRank || 'N/A'}</div>
            <div className="stat-label">Overall Rank</div>
          </div>
        </div>

        <div className="stat-card info">
          <div className="stat-icon">👥</div>
          <div className="stat-content">
            <div className="stat-value">{stats.totalUsers.toLocaleString()}</div>
            <div className="stat-label">Total Users</div>
          </div>
        </div>

        <div className="stat-card warning">
          <div className="stat-icon">📊</div>
          <div className="stat-content">
            <div className="stat-value">{stats.gameweekPoints}</div>
            <div className="stat-label">Gameweek Points</div>
          </div>
        </div>

        <div className="stat-card orange">
          <div className="stat-icon">🎪</div>
          <div className="stat-content">
            <div className="stat-value">{stats.leaguesJoined}</div>
            <div className="stat-label">Leagues Joined</div>
          </div>
        </div>
      </div>

      <div className="quick-actions">
        <h2>Quick Actions</h2>
        <div className="actions-grid">
          <div className="action-card" onClick={() => navigate('/add-team')}>
            <span className="action-icon">➕</span>
            <h3>Add Team</h3>
            <p>Create your dream team</p>
          </div>

          <div className="action-card" onClick={() => navigate('/modify-team')}>
            <span className="action-icon">✏️</span>
            <h3>Modify Team</h3>
            <p>Update your squad</p>
          </div>

          <div className="action-card" onClick={() => navigate('/leagues')}>
            <span className="action-icon">🏆</span>
            <h3>Join League</h3>
            <p>Compete with others</p>
          </div>

          <div className="action-card" onClick={() => navigate('/points')}>
            <span className="action-icon">📈</span>
            <h3>View Points</h3>
            <p>Check your performance</p>
          </div>

          <div className="action-card" onClick={() => navigate('/fixtures')}>
            <span className="action-icon">📅</span>
            <h3>Fixtures</h3>
            <p>Upcoming matches</p>
          </div>

          <div className="action-card" onClick={() => navigate('/stats')}>
            <span className="action-icon">📊</span>
            <h3>Player Stats</h3>
            <p>Analyze players</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MainMenu;
