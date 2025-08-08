import React from 'react';

export default function OutputBox({ proposal }){
  const downloadPdf = async () => {
    try {
      const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/proposal/export-pdf`, {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify({ proposal, title: 'proposal' })
      });
      if (!res.ok) return alert('PDF failed');
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'proposal.pdf';
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      alert('PDF error: ' + err.message);
    }
  };

  return (
    <div style={{marginTop:20}}>
      <h3>Generated Proposal</h3>
      <pre>{proposal}</pre>
      <div style={{marginTop:12}}>
        <button onClick={downloadPdf} className="secondary">Download PDF</button>
      </div>
    </div>
  );
}
