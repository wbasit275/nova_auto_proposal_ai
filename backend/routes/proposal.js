import express from 'express';
import fetch from 'node-fetch';
import PDFDocument from 'pdfkit';
import { supabase } from '../utils/supabaseClient.js';

const router = express.Router();

// Helper: ensure usage table exists and is simple
// POST /api/proposal
router.post('/', async (req, res) => {
  try {
    const { userId, skill, experience, clientType, tone } = req.body;
    if (!userId || !skill) {
      return res.status(400).json({ error: 'userId and skill are required' });
    }

    // Check usage row
    const { data: usageRows, error: usageErr } = await supabase
      .from('usage')
      .select('*')
      .eq('user_id', userId);

    if (usageErr) {
      console.warn('Supabase usage check error:', usageErr.message);
    }

    const usageRow = (usageRows && usageRows.length) ? usageRows[0] : null;
    const freeLimit = 5;

    if (usageRow && usageRow.count >= freeLimit) {
      return res.status(403).json({ error: 'Free limit reached' });
    }

    // Build prompt
    const prompt = `You are a professional proposal writer.
Write a clear, persuasive freelance proposal.

Skill: ${skill}
Experience: ${experience}
Client type: ${clientType}
Tone: ${tone || 'Formal'}

Output structure:
- Short intro (1-2 lines)
- Scope of work (bullet points)
- Deliverables with timeline
- Pricing suggestion
- Call to action
`;

    const aiResp = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'openai/gpt-3.5-turbo',
        messages: [{ role: 'user', content: prompt }]
      })
    });

    const aiData = await aiResp.json();
    const proposal = aiData?.choices?.[0]?.message?.content || aiData?.output || 'AI returned no content';

    // Save/update usage
    if (!usageRow) {
      await supabase.from('usage').insert([{ user_id: userId, count: 1 }]);
    } else {
      await supabase.from('usage').update({ count: usageRow.count + 1 }).eq('user_id', userId);
    }

    return res.json({ proposal });

  } catch (err) {
    console.error('Generate error', err);
    return res.status(500).json({ error: 'AI generation failed', details: err.message });
  }
});

// POST /api/proposal/export-pdf
router.post('/export-pdf', async (req, res) => {
  try {
    const { proposal, title } = req.body;
    if (!proposal) return res.status(400).json({ error: 'proposal text required' });

    const doc = new PDFDocument({ margin: 40 });
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="${(title || 'proposal').replace(/\s+/g,'_')}.pdf"`);

    doc.fontSize(18).text('Professional Proposal', { align: 'center' });
    doc.moveDown();
    doc.fontSize(12).text(proposal, { align: 'left' });

    doc.end();
    doc.pipe(res);

  } catch (err) {
    console.error('PDF error', err);
    res.status(500).json({ error: 'PDF generation failed', details: err.message });
  }
});

export default router;
