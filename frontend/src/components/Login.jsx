import React, { useState } from 'react';
import { supabase } from '../supabaseClient.js';

export default function Login(){
  const [email, setEmail] = useState('');

  const signInWithEmail = async () => {
    if (!email) return alert('Enter email');
    const { error } = await supabase.auth.signInWithOtp({ email });
    if (error) return alert('Error: ' + error.message);
    alert('Check your email for login link.');
  };

  const signInWithGoogle = async () => {
    await supabase.auth.signInWithOAuth({ provider: 'google' });
  };

  return (
    <div>
      <h1 style={{marginBottom:12}}>Auto Proposal AI</h1>
      <p>Generate polished proposals in minutes — free tier available.</p>

      <div style={{marginTop:16}}>
        <input placeholder="Email (magic link)" value={email} onChange={(e)=>setEmail(e.target.value)} />
        <button onClick={signInWithEmail} style={{marginTop:8}}>Send Magic Link</button>
      </div>

      <div style={{marginTop:16}}>
        <button onClick={signInWithGoogle}>Sign in with Google</button>
      </div>
    </div>
  );
}
