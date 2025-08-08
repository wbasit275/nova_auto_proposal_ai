import React, { useEffect, useState } from 'react';
import Login from './components/Login.jsx';
import ProposalForm from './components/ProposalForm.jsx';
import { supabase } from './supabaseClient.js';

export default function App(){
  const [user, setUser] = useState(null);

  useEffect(() => {
    // initial session check
    supabase.auth.getSession().then(({ data }) => setUser(data.session?.user || null));
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user || null);
    });
    return () => { sub.subscription?.unsubscribe?.(); };
  }, []);

  return (
    <div className="container">
      {!user ? <Login /> : <ProposalForm user={user} />}
    </div>
  );
}
