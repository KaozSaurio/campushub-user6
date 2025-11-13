async function calificar() {
  const id = document.getElementById('id').value;
  const score = document.getElementById('score').value;
  const feedback = document.getElementById('feedback').value;

  const body = score ? { score: parseFloat(score), feedback } : { score: null };

  const res = await fetch(`http://localhost:3000/api/v1/submissions/${id}/grade`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer docente123' },
    body: JSON.stringify(body)
  });

  const data = await res.json();
  document.getElementById('resultado').innerHTML = `
    <h3>${data.message}</h3>
    <p><strong>Nota:</strong> ${score || 'NO ACREDITA'}</p>
    <p><strong>Estado:</strong> ${data.status}</p>
  `;
  cargarKPI();
}

async function cargarKPI() {
  const res = await fetch('http://localhost:3000/api/v1/kpi');
  const data = await res.json();
  document.getElementById('kpi').innerHTML = `
    <h3>KPI</h3>
    <p>Aprobados: ${data.APROBADO}</p>
    <p>Reprobados: ${data.REPROBADO}</p>
    <p>No acredita: ${data['NO ACREDITA']}</p>
  `;
}
cargarKPI();