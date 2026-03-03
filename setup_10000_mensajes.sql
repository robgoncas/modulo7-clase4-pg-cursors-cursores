
DROP TABLE IF EXISTS mensajes;

CREATE TABLE mensajes (
    id SERIAL PRIMARY KEY,
    contenido TEXT NOT NULL,
    fecha TIMESTAMP DEFAULT NOW()
);

INSERT INTO mensajes (contenido)
SELECT 'Mensaje número ' || generate_series(1,10000);

SELECT COUNT(*) FROM mensajes;
