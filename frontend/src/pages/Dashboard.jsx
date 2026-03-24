import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

export default function Dashboard() {
  const [elections, setElections] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem('user'));
  const navigate = useNavigate();

  const [showAddElection, setShowAddElection] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    fetchElections();
  }, []);

  const fetchElections = async () => {
    try {
      const { data } = await api.get('/elections');
      setElections(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const handleCreateElection = async (e) => {
    e.preventDefault();
    try {
      await api.post('/elections', { title, description });
      setTitle('');
      setDescription('');
      setShowAddElection(false);
      fetchElections();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <div className="nav">
        <div className="nav-brand">DecentralVote</div>
        <div>
          <span style={{marginRight: '1rem'}}>Hello, {user?.name} {user?.isAdmin ? '(Admin)' : ''}</span>
          <button className="btn-secondary" style={{width: 'auto', marginTop: 0}} onClick={handleLogout}>Logout</button>
        </div>
      </div>

      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem'}}>
        <h2>Active Elections</h2>
        {user?.isAdmin && (
          <button className="btn-primary" style={{width: 'auto'}} onClick={() => setShowAddElection(!showAddElection)}>
            {showAddElection ? 'Cancel' : 'Create Election'}
          </button>
        )}
      </div>

      {showAddElection && (
        <div className="glass-card" style={{marginBottom: '2rem'}}>
          <h3>Create New Election</h3>
          <form onSubmit={handleCreateElection}>
            <input type="text" placeholder="Election Title" value={title} onChange={e => setTitle(e.target.value)} required />
            <input type="text" placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} required />
            <button type="submit" className="btn-primary">Create</button>
          </form>
        </div>
      )}

      {loading ? (
        <p>Loading elections...</p>
      ) : (
        <div className="grid">
          {elections.map(election => (
            <div key={election._id} className="glass-card">
              <h3>{election.title}</h3>
              <p style={{color: 'var(--text-muted)'}}>{election.description}</p>
              <div className="badge">{election.isActive ? 'Active' : 'Ended'}</div>
              <br/>
              <button className="btn-primary" onClick={() => navigate(`/election/${election._id}`)}>
                View & Vote
              </button>
            </div>
          ))}
          {elections.length === 0 && <p>No elections found.</p>}
        </div>
      )}
    </div>
  );
}
