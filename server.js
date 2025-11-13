import express from 'express';

const app = express();
app.use(express.json());

// Simula base de datos
let submissions = [
  { id: '67a1b2c3d4e5f6789012346', score: null }
];

app.post('/api/v1/submissions/:id/grade', (req, res) => {
  const { score } = req.body;
  if (score < 0 || score > 5) return res.status(400).json({ error: '0-5' });

  const sub = submissions.find(s => s.id === req.params.id);
  if (!sub || sub.score !== null) return res.status(404).json({ error: 'Ya calificada' });

  sub.score = score;
  console.log(`Calificado con ${score}/5.0`);
  res.json({ message: 'Calificado', score });
});

app.get('/kpi', (req, res) => {
  const avg = submissions.filter(s => s.score).reduce((a, b) => a + b.score, 0) / submissions.filter(s => s.score).length || 0;
  console.log('Ranking:', avg);
  res.json({ avg });
});

app.listen(3000, () => console.log('API EN http://localhost:3000'));