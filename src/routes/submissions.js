import express from 'express';
import { MongoClient, ObjectId } from 'mongodb';

const router = express.Router();
const client = new MongoClient('mongodb://localhost:27017/campushub');
await client.connect();
const db = client.db();
const submissions = db.collection('submissions');

function getStatus(score) {
  if (score === null) return 'NO ACREDITA';
  if (score >= 7) return 'APROBADO';
  return 'REPROBADO';
}

router.post('/:id/grade', async (req, res) => {
  const { id } = req.params;
  const { score, feedback } = req.body;
  const auth = req.headers.authorization;

  if (!auth || auth !== 'Bearer docente123') {
    return res.status(401).json({ error: 'Solo el docente' });
  }

  if (score !== null && (score < 0 || score > 10)) {
    return res.status(400).json({ error: 'Calificación 0.0 - 10.0' });
  }

  const result = await submissions.updateOne(
    { _id: new ObjectId(id), score: null },
    { 
      $set: { 
        score: score === null ? null : parseFloat(score),
        feedback: feedback || null,
        status: getStatus(score),
        gradedAt: new Date()
      }
    }
  );

  if (result.matchedCount === 0) {
    return res.status(404).json({ error: 'Ya calificada o no existe' });
  }

  res.json({ 
    message: 'Calificado', 
    score, 
    status: getStatus(score) 
  });
});

export default router;