import React, { useState } from 'react';
import OutputBox from './OutputBox.jsx';

export default function ProposalForm({ user }){
  const [skill, setSkill] = useState('');
  const [experience, setExperience] = useState('');
  const [clientType, setClientType] = useState('');
  const [tone, setTone] = useState('Formal');
  const [loading, setLoading] = useState(false);
  const [proposal, setProposal] = useState(null);

  const generate = async () => {
    if (!skill) return alert('Enter your skill');
    setLoading(true);
    try {
      const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/proposal`, {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify({
          userId: user.id,
          skill, experience, clientType, tone
        })
      });
      const data = await res.json();
      if (!res.ok) {
        return alert(data.error || 'Generation failed');
      }
      setProposal(data.proposal);
    } catch (err) {
      alert('Network error: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <h2>Welcome, {user.email}</h2>
        <button onClick={() => supabase.auth.signOut()}>Logout</button>
      </div>

      <div style={{marginTop:16}}>
        <label>Skill</label>
        <input value={skill} onChange={(e)=>setSkill(e.target.value)} placeholder="e.g., React developer" />
        <label>Experience</label>
        <input value={experience} onChange={(e)=>setExperience(e.target.value)} placeholder="e.g., 5 years" />
        <label>Client Type</label>
        <input value={clientType} onChange={(e)=>setClientType(e.target.value)} placeholder="e.g., small business, startup" />
        <label>Tone</label>
        <select value={tone} onChange={(e)=>setTone(e.target.value)} style={{width:'100%', padding:8, marginTop:8}}>
          <option>Formal</option>
          <option>Casual</option>
          <option>Salesy</option>
          <option>Technical</option>
        </select>

        <button onClick={generate} style={{marginTop:12}} disabled={loading}>
          {loading ? 'Generating...' : 'Generate Proposal'}
        </button>
      </div>

      {proposal && <OutputBox proposal={proposal} />}
    </div>
  );
}
