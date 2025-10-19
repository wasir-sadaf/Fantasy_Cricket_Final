import { useState, useEffect } from 'react';
import './Leagues.css';

function Leagues({ user }) {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showJoinModal, setShowJoinModal] = useState(false);
  const [selectedLeague, setSelectedLeague] = useState(null);
  const [newLeague, setNewLeague] = useState({ name: '', type: 'public' });
  const [joinKey, setJoinKey] = useState('');
  const [teamName, setTeamName] = useState('');
  const [userLeagues, setUserLeagues] = useState([]);
  const [availableLeagues, setAvailableLeagues] = useState([]);

  useEffect(() => {
    const fetchUserLeagues = async () => {
      if (!user?.user_id) return;
      try {
        const res = await fetch(`http://localhost:3000/api/user/${user.user_id}/leagues`);
        const data = await res.json();
        setUserLeagues(data || []);
      } catch (err) {
        console.error('Error fetching user leagues:', err);
      }
    };

    const fetchLeagues = async () => {
      try {
        const privateRes = await fetch('http://localhost:3000/api/fantasy-private-league');
        const privateData = await privateRes.json();
        const privateLeagues = privateData.map(l => ({
          id: l.private_league_id,
          name: l.name,
          type: 'private',
          members: l.members || 0,
          creator: l.created_by,
          joinKey: l.invite_code,
          createdAt: new Date().toISOString().split('T')[0]
        }));

        const publicRes = await fetch('http://localhost:3000/api/league');
        const publicData = await publicRes.json();
        const publicLeagues = publicData.map(l => ({
          id: l.league_id,
          name: l.name,
          type: 'public',
          members: l.members || 0,
          creator: l.created_by,
          joinKey: null,
          createdAt: new Date(l.start_date).toISOString().split('T')[0]
        }));

        setAvailableLeagues([...privateLeagues, ...publicLeagues]);
      } catch (err) {
        console.error('Error fetching leagues:', err);
      }
    };

    fetchUserLeagues();
    fetchLeagues();
  }, [user]);

  const generateJoinKey = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let key = '';
    for (let i = 0; i < 8; i++) key += chars.charAt(Math.floor(Math.random() * chars.length));
    return key;
  };

  const handleCreateLeague = async () => {
    if (!newLeague.name.trim()) {
      alert('Please enter a league name!');
      return;
    }
    if (!user?.user_id) {
      alert('User not logged in!');
      return;
    }

    const createdLeague = {
      name: newLeague.name,
      type: newLeague.type,
      created_by: user.user_id,
      joinKey: newLeague.type === 'private' ? generateJoinKey() : null
    };

    try {
      const res = await fetch('http://localhost:3000/api/league', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(createdLeague)
      });
      const savedLeague = await res.json();

      const leagueData = {
        id: savedLeague.league_id,
        name: newLeague.name,
        type: newLeague.type,
        members: 1,
        creator: user.username,
        joinKey: createdLeague.joinKey,
        createdAt: new Date().toISOString().split('T')[0]
      };
      setAvailableLeagues(prev => [leagueData, ...prev]);
      setUserLeagues(prev => [...prev, { ...leagueData, rank: 1, points: 0 }]);

      if (createdLeague.joinKey) alert(`League created! Join key: ${createdLeague.joinKey}`);
      else alert('League created successfully!');

      setNewLeague({ name: '', type: 'public' });
      setShowCreateModal(false);
    } catch (err) {
      console.error('Error creating league:', err);
      alert('Failed to create league. Check console.');
    }
  };

  const handleJoinLeague = (league) => {
    if (userLeagues.find(l => l.id === league.id)) {
      alert('You have already joined this league!');
      return;
    }

    setSelectedLeague(league);
    setShowJoinModal(true);
  };

  const joinLeagueDirectly = async (league) => {
    if (!user?.user_id || !teamName.trim()) {
      alert('Please enter a team name!');
      return;
    }

    try {
      const res = await fetch('http://localhost:3000/api/fantasyteam', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user_id: user.user_id,
          league_id: league.id,
          team_name: teamName
        })
      });

      if (!res.ok) throw new Error('Join request failed');
      const result = await res.json();

      setUserLeagues(prev => [...prev, { ...league, rank: 1, points: 0 }]);
      setAvailableLeagues(prev => prev.map(l => l.id === league.id ? { ...l, members: l.members + 1 } : l));

      alert(`Successfully joined ${league.name}!`);
      setShowJoinModal(false);
      setJoinKey('');
      setTeamName('');
      setSelectedLeague(null);
    } catch (err) {
      console.error('Error joining league:', err);
      alert('Failed to join league. Check console.');
    }
  };

  const handleJoinPrivateLeague = () => {
    if (!joinKey.trim()) {
      alert('Please enter the join key!');
      return;
    }

    if (joinKey.toUpperCase() === selectedLeague.joinKey) joinLeagueDirectly(selectedLeague);
    else alert('Invalid join key!');
  };

  const isLeagueJoined = (leagueId) => userLeagues.some(l => l.id === leagueId);

  return (
    <div className="leagues-container">
      <div className="leagues-header">
        <h1>🏆 Leagues</h1>
        <p>Join leagues and compete with other players</p>
      </div>

      <div className="league-actions">
        <button onClick={() => setShowJoinModal(true)} className="action-btn join-btn">Join a League</button>
        <button onClick={() => setShowCreateModal(true)} className="action-btn create-btn">Create a League</button>
      </div>

      <div className="my-leagues-section">
        <h2>My Leagues ({userLeagues.length})</h2>
        {userLeagues.length === 0 ? (
          <div className="empty-state"><p>You haven't joined any leagues yet.</p></div>
        ) : (
          <div className="leagues-grid">
            {userLeagues.map(league => (
              <div key={league.id} className="league-card my-league">
                <div className="league-card-header">
                  <h3>{league.name}</h3>
                  <span className="members-badge">👥 {league.members || 'N/A'} members</span>
                </div>
                <div className="league-stats">
                  <div className="stat"><span className="stat-label">Your Rank</span><span className="stat-value">#{league.rank}</span></div>
                  <div className="stat"><span className="stat-label">Your Points</span><span className="stat-value">{league.points}</span></div>
                </div>
                <button className="view-details-btn">View Details</button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="available-leagues-section">
        <h2>Available Leagues</h2>
        <div className="leagues-grid">
          {availableLeagues.map(league => (
            <div key={league.id} className="league-card">
              <div className="league-card-header">
                <h3>{league.name}</h3>
                <span className={`type-badge ${league.type}`}>{league.type === 'private' ? '🔒 Private' : '🌐 Public'}</span>
              </div>
              <div className="league-info">
                <p><strong>Members:</strong> {league.members}</p>
                <p><strong>Created by:</strong> {league.creator}</p>
                <p><strong>Created:</strong> {league.createdAt}</p>
              </div>
              <button
                onClick={() => handleJoinLeague(league)}
                className={`join-league-btn ${isLeagueJoined(league.id) ? 'joined' : ''}`}
                disabled={isLeagueJoined(league.id)}
              >
                {isLeagueJoined(league.id) ? '✓ Joined' : 'Join League'}
              </button>
            </div>
          ))}
          {availableLeagues.length === 0 && <p>No leagues available yet.</p>}
        </div>
      </div>

      {/* Create League Modal */}
      {showCreateModal && (
        <div className="modal-overlay" onClick={() => setShowCreateModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header"><h2>Create New League</h2><button onClick={() => setShowCreateModal(false)} className="close-btn">×</button></div>
            <div className="modal-body">
              <div className="form-group">
                <label>League Name *</label>
                <input type="text" value={newLeague.name} onChange={(e) => setNewLeague({ ...newLeague, name: e.target.value })} placeholder="Enter league name" className="modal-input"/>
              </div>
              <div className="form-group">
                <label>League Type *</label>
                <div className="radio-group">
                  <label className="radio-label"><input type="radio" name="leagueType" value="public" checked={newLeague.type === 'public'} onChange={(e) => setNewLeague({ ...newLeague, type: e.target.value })}/><span>Public</span></label>
                  <label className="radio-label"><input type="radio" name="leagueType" value="private" checked={newLeague.type === 'private'} onChange={(e) => setNewLeague({ ...newLeague, type: e.target.value })}/><span>Private</span></label>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button onClick={handleCreateLeague} className="modal-btn add-btn">Create</button>
              <button onClick={() => { setNewLeague({ name: '', type: 'public' }); setShowCreateModal(false) }} className="modal-btn clear-btn">Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Join League Modal */}
      {showJoinModal && selectedLeague && (
        <div className="modal-overlay" onClick={() => setShowJoinModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header"><h2>Join League</h2><button onClick={() => setShowJoinModal(false)} className="close-btn">×</button></div>
            <div className="modal-body">
              <p>Enter your team name to join "{selectedLeague.name}"</p>
              {selectedLeague.type === 'private' && (
                <div className="form-group">
                  <label>Join Key *</label>
                  <input type="text" value={joinKey} onChange={(e) => setJoinKey(e.target.value.toUpperCase())} placeholder="Enter join key" className="modal-input"/>
                </div>
              )}
              <div className="form-group">
                <label>Team Name *</label>
                <input type="text" value={teamName} onChange={(e) => setTeamName(e.target.value)} placeholder="Enter your team name" className="modal-input"/>
              </div>
            </div>
            <div className="modal-footer">
              <button onClick={() => selectedLeague.type === 'private' ? handleJoinPrivateLeague() : joinLeagueDirectly(selectedLeague)} className="modal-btn add-btn">Join</button>
              <button onClick={() => { setJoinKey(''); setTeamName(''); setShowJoinModal(false); setSelectedLeague(null); }} className="modal-btn clear-btn">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Leagues;
