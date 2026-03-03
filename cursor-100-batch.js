
const { Pool } = require('pg');
const Cursor = require('pg-cursor');

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'biblioteca',
  password: 'postgres',
  port: 5433,
});

async function leerMensajesConCursor() {
  const client = await pool.connect();

  try {
    console.log("Conexión establecida");

    //client.query("SELECT * FROM mensajes");
    //client.query("SELECT * FROM mensajes WHERE id=$1", [1]);
    //client.query({});
    const cursor = client.query(new Cursor('SELECT * FROM mensajes ORDER BY id'));

    const batchSize = 100;
    let totalProcesados = 0;

    while (true) {
      const rows = await new Promise((resolve, reject) => {
        cursor.read(batchSize, (err, rows) => {
          if (err) reject(err);
          else resolve(rows);
        });
      });

      if (rows.length === 0) {
        console.log("No hay más registros.");
        break;
      }

      console.log(`Procesando bloque de ${rows.length} registros`);

      rows.forEach(row => {
        console.log(`ID: ${row.id} - ${row.contenido}`);
      });

      totalProcesados += rows.length;
    }

    console.log(`Total procesados: ${totalProcesados}`);

    cursor.close(() => {
      console.log("Cursor cerrado");
      client.release();
      console.log("Conexión liberada");
    });

  } catch (error) {
    console.error("Error:", error);
    client.release();
  }
}

leerMensajesConCursor();
