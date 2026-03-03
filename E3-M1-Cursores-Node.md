
# E3-M1 – Manejo de Cursores en Node.js con PostgreSQL

## Objetivo
Aprender a utilizar cursores en Node.js para leer grandes volúmenes de datos desde PostgreSQL de forma eficiente.

---

## ¿Qué es un cursor?

Un cursor permite recorrer resultados de una consulta SQL por partes (bloques, lotes, chunks),
evitando cargar todos los registros en memoria del servidor de BD al mismo tiempo.

---

## Instalación

npm install pg pg-cursor

---

## Ejercicio

Leer 10.000 registros desde PostgreSQL en bloques de 100 registros.
