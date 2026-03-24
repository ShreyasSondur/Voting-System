import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts';

export default function ElectionDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [voteMsg, setVoteMsg] = useState({ type: '', text: '' });
  
  const user = JSON.parse(localStorage.getItem('user'));
  const isAdmin = user?.isAdmin;

  const [showAddCandidate, setShowAddCandidate] = useState(false);
  const [name, setName] = useState('');
  const [party, setParty] = useState('');

  useEffect(() => {
    fetchCandidates();
  }, [id]);

  const fetchCandidates = async () => {
    try {
      const { data } = await api.get(`/elections/${id}/candidates`);
      setCandidates(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddCandidate = async (e) => {
    e.preventDefault();
    try {
      await api.post(`/elections/${id}/candidates`, { name, party });
      setName('');
      setParty('');
      setShowAddCandidate(false);
      fetchCandidates();
    } catch (err) {
      console.error(err);
    }
  };

  const handleRemoveCandidate = async (candidateId) => {
    if (!window.confirm('Are you sure you want to remove this candidate?')) return;
    try {
      await api.delete(`/elections/${id}/candidates/${candidateId}`);
      fetchCandidates();
    } catch (err) {
      console.error(err);
    }
  };

  const castVote = async (candidateId) => {
    if (!window.confirm('Are you sure you want to vote for this candidate? This cannot be undone.')) return;
    try {
      const { data } = await api.post('/votes', {
        userId: user._id,
        electionId: id,
        candidateId
      });
      setVoteMsg({ type: 'success', text: `Vote cast securely! Hash: ${data.voteHash.substring(0, 16)}...` });
      fetchCandidates(); 
    } catch (err) {
      setVoteMsg({ type: 'error', text: err.response?.data?.message || 'Error casting vote' });
    }
  };

  return (
    <div>
      <div className="nav">
        <div className="nav-brand" style={{cursor: 'pointer'}} onClick={() => navigate('/')}>
          ← Back to Dashboard
        </div>
        <div>
          <span style={{marginRight: '1rem'}}>{user?.name} {isAdmin && '(Admin Mode)'}</span>
        </div>
      </div>

      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem'}}>
        <h2>Election Arena</h2>
        {isAdmin && (
          <button className="btn-primary" style={{width: 'auto'}} onClick={() => setShowAddCandidate(!showAddCandidate)}>
            {showAddCandidate ? 'Close Panel' : 'Manage Candidates'}
          </button>
        )}
      </div>

      {voteMsg.text && (
        <div className={voteMsg.type === 'error' ? 'error-msg' : 'success-msg'} style={{padding: '1rem', background: 'rgba(0,0,0,0.2)', borderRadius: '8px', marginBottom: '1rem'}}>
          {voteMsg.text}
        </div>
      )}

      {isAdmin && (
        <div className="glass-card" style={{marginBottom: '2rem', border: '1px solid var(--accent)'}}>
          <h3 style={{color: 'var(--accent)'}}>Admin Control Panel & Analytics</h3>
          
          <div style={{height: 300, marginTop: '2rem', marginBottom: '2rem'}}>
            <h4 style={{textAlign: 'center', marginBottom: '1rem'}}>Live Voting Statistics</h4>
            {candidates.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={candidates} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="name" stroke="#94A3B8" />
                  <YAxis allowDecimals={false} stroke="#94A3B8" />
                  <Tooltip cursor={{fill: 'rgba(255,255,255,0.05)'}} contentStyle={{backgroundColor: '#1E293B', border: 'none', borderRadius: '8px'}}/>
                  <Legend />
                  <Bar dataKey="votesCount" name="Total Votes" fill="#4F46E5" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <p style={{textAlign: 'center', color: 'var(--text-muted)'}}>No candidates to display data for.</p>
            )}
          </div>

          <hr style={{borderColor: 'var(--border)', margin: '2rem 0'}} />

          {showAddCandidate && (
             <div style={{marginTop: '1rem'}}>
                <h4>Add New Candidate</h4>
                <form onSubmit={handleAddCandidate} style={{display: 'flex', gap: '1rem', marginTop: '1rem'}}>
                  <input type="text" placeholder="Candidate Name" value={name} onChange={e => setName(e.target.value)} required />
                  <input type="text" placeholder="Party (Optional)" value={party} onChange={e => setParty(e.target.value)} />
                  <button type="submit" className="btn-primary" style={{width: '200px', height: 'fit-content'}}>Add</button>
                </form>
             </div>
          )}

          {candidates.length > 0 && (
             <div style={{marginTop: '2rem'}}>
               <h4>Current Roster</h4>
               <ul style={{listStyle: 'none', padding: 0}}>
                 {candidates.map(c => (
                    <li key={c._id} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', background: 'rgba(0,0,0,0.2)', marginBottom: '0.5rem', borderRadius: '8px'}}>
                       <div><strong>{c.name}</strong> ({c.party || 'Independent'}) - {c.votesCount} Votes</div>
                       <button className="btn-primary" style={{background: '#EF4444', width: 'auto', padding: '0.5rem 1rem'}} onClick={() => handleRemoveCandidate(c._id)}>Remove Member</button>
                    </li>
                 ))}
               </ul>
             </div>
          )}
        </div>
      )}

      {loading ? (
        <p>Loading candidates...</p>
      ) : (
        <div>
          <h3>Cast Your Vote</h3>
          <div className="grid" style={{marginTop: '1rem'}}>
            {candidates.map(candidate => (
              <div key={candidate._id} className="glass-card" style={{display: 'flex', flexDirection: 'column', justifyContent: 'space-between'}}>
                <div>
                  <h3>{candidate.name}</h3>
                  <p style={{color: 'var(--text-muted)'}}>Party: {candidate.party || 'Independent'}</p>
                  <h2 style={{color: 'var(--accent)', marginTop: '1rem'}}>{candidate.votesCount} Votes</h2>
                </div>
                {!isAdmin && (
                  <button className="btn-primary" style={{marginTop: '1rem'}} onClick={() => castVote(candidate._id)}>
                    Vote for {candidate.name}
                  </button>
                )}
              </div>
            ))}
            {candidates.length === 0 && <p>No candidates available yet.</p>}
          </div>
        </div>
      )}
    </div>
  );
}
