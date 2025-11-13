import { MongoClient } from 'mongodb';

const client = new MongoClient('mongodb://localhost:27017/campushub');
await client.connect();
const db = client.db();
const result = await db.collection('submissions').aggregate([
  {
    $group: {
      _id: "$status",
      count: { $sum: 1 }
    }
  }
]).toArray();

const kpi = { APROBADO: 0, REPROBADO: 0, 'NO ACREDITA': 0, PENDIENTE: 0 };
result.forEach(r => kpi[r._id] = r.count);

console.log('KPI:');
console.table(kpi);
await client.close();