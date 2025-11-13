import express from 'express';
import submissionRoutes from './routes/submissions.js';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());

// Servir interfaz
app.use(express.static(path.join(__dirname, '../public')));
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

// API
app.use('/api/v1/submissions', submissionRoutes);

app.listen(3000, () => {
  console.log('INTERFAZ + API: http://localhost:3000');
});