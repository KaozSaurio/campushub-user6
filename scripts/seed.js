import { MongoClient, ObjectId } from 'mongodb';

const client = new MongoClient('mongodb://localhost:27017/campushub');
await client.connect();
const db = client.db();
await db.dropDatabase();

await db.collection('submissions').insertMany([
  {
    _id: new ObjectId('67a1b2c3d4e5f67890123456'),  // ← 24 caracteres
    alumno: "Juan Pérez",
    tarea: "Tarea 1",
    score: null,
    status: "PENDIENTE",
    feedback: null
  },
  {
    _id: new ObjectId('67a1b2c3d4e5f67890123457'),  // ← 24 caracteres
    alumno: "Ana Gómez",
    tarea: "Tarea 1",
    score: null,
    status: "NO ACREDITA",
    feedback: null
  },
  {
    _id: new ObjectId('67a1b2c3d4e5f67890123458'),  // ← 24 caracteres
    alumno: "Luis Ramírez",
    tarea: "Tarea 1",
    score: 5.0,
    status: "REPROBADO",
    feedback: "Mejorar"
  }
]);

console.log('SEED LISTO: 3 alumnos');
await client.close();