const { Client } = require('pg');
const fs = require('fs');
const path = require('path');

// Leer variables de .env
const envPath = path.join(__dirname, '.env');
const envConfig = {};
if (fs.existsSync(envPath)) {
  const lines = fs.readFileSync(envPath, 'utf8').split('\n');
  lines.forEach(line => {
    const match = line.match(/^\s*([\w.-]+)\s*=\s*(.*)?\s*$/);
    if (match) {
      let value = match[2] ? match[2].trim() : '';
      if (value.startsWith('"') && value.endsWith('"')) {
        value = value.substring(1, value.length - 1);
      }
      envConfig[match[1]] = value;
    }
  });
}

const host = envConfig.DB_HOST || 'localhost';
const port = parseInt(envConfig.DB_PORT || '5432', 10);
const user = envConfig.DB_USERNAME || 'postgres';
const password = envConfig.DB_PASSWORD || 'postgres';
const dbName = envConfig.DB_DATABASE || 'freelance_hub';

const client = new Client({
  host,
  port,
  user,
  password,
  database: 'postgres' // Conectarse a la bd por defecto
});

client.connect()
  .then(() => {
    console.log(`Conectado a PostgreSQL en ${host}:${port}. Creando base de datos "${dbName}"...`);
    return client.query(`CREATE DATABASE ${dbName}`);
  })
  .then(() => {
    console.log(`Base de datos "${dbName}" creada con éxito.`);
    process.exit(0);
  })
  .catch(err => {
    if (err.code === '42P04') {
      console.log(`La base de datos "${dbName}" ya existe.`);
      process.exit(0);
    } else {
      console.error('Error al crear la base de datos:', err.message);
      process.exit(1);
    }
  });
