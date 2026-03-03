
# E3-M1 – Manejo de Cursores en Node.js con PostgreSQL

## 🎯 Objetivo

Aprender a utilizar cursores en Node.js para leer grandes volúmenes de datos desde PostgreSQL de forma eficiente, evitando cargar todos los registros en memoria al mismo tiempo.

---

# 1️⃣ ¿Qué es un cursor?

Un cursor es un mecanismo que permite recorrer los resultados de una consulta SQL por partes (en bloques).

En lugar de ejecutar:

SELECT * FROM mensajes;

Y traer todos los registros de una sola vez, podemos traerlos en grupos:

- 100 registros
- luego otros 100
- luego otros 100
- hasta finalizar

---

# 2️⃣ ¿Por qué usar cursores?

Cuando trabajamos con:

- Miles o millones de registros
- Reportes masivos
- Exportaciones a CSV
- Procesamiento de logs
- Migraciones de datos

Un SELECT tradicional puede:

- Consumir mucha memoria
- Bloquear el event loop
- Volver lenta la aplicación

El cursor permite:

✔ Controlar el consumo de memoria  
✔ Procesar datos por bloques  
✔ Escalar mejor la aplicación  

---

# 3️⃣ SELECT tradicional vs Cursor

| SELECT tradicional | Cursor |
|--------------------|--------|
| Trae todo a memoria | Trae por bloques |
| Más simple | Más eficiente |
| Puede colapsar memoria | Controla recursos |
| Ideal para pocos registros | Ideal para grandes volúmenes |

---

# 4️⃣ Instalación

npm install pg pg-cursor

---

# 5️⃣ Flujo del cursor

1. Abrir conexión.
2. Crear cursor.
3. Leer N registros.
4. Procesarlos.
5. Repetir hasta que no haya más datos.
6. Cerrar cursor.
7. Liberar conexión.

---

# 6️⃣ Ejemplo práctico – Leer 10.000 registros en bloques de 100

## setup_10000_mensajes.sql

DROP TABLE IF EXISTS mensajes;

CREATE TABLE mensajes (
    id SERIAL PRIMARY KEY,
    contenido TEXT NOT NULL,
    fecha TIMESTAMP DEFAULT NOW()
);

INSERT INTO mensajes (contenido)
SELECT 'Mensaje número ' || generate_series(1,10000);

SELECT COUNT(*) FROM mensajes;

---

## cursor-100-batch.js

const { Pool } = require('pg');
const Cursor = require('pg-cursor');

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'mi_db',
  password: 'password',
  port: 5432,
});

async function leerMensajesConCursor() {
  const client = await pool.connect();

  try {
    const cursor = client.query(
      new Cursor('SELECT * FROM mensajes ORDER BY id')
    );

    const batchSize = 100;
    let totalProcesados = 0;

    while (true) {
      const rows = await new Promise((resolve, reject) => {
        cursor.read(batchSize, (err, rows) => {
          if (err) reject(err);
          else resolve(rows);
        });
      });

      if (rows.length === 0) break;

      console.log(`Procesando bloque de ${rows.length} registros`);

      rows.forEach(row => {
        console.log(`ID: ${row.id} - ${row.contenido}`);
      });

      totalProcesados += rows.length;
    }

    console.log(`Total procesados: ${totalProcesados}`);

    cursor.close(() => client.release());

  } catch (error) {
    console.error(error);
    client.release();
  }
}

leerMensajesConCursor();

---

# 🧠 Desafío para el alumno

Modificar el tamaño del batch:

- 10
- 500
- 1000

Y observar el comportamiento del sistema.
