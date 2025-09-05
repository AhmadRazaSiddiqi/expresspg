import { Client } from 'pg';

const connectionString = process.env.PG_URI;
const client = new Client({
  connectionString,
  ssl: {
    rejectUnauthorized: false,
  },
});

export async function main() {
  try {
    await client.connect();
    console.log('✅ Connected to PostgreSQL!');

    const res = await client.query('SELECT NOW()');
    console.log('Server time:', res.rows[0]);
  } catch (err) {
    console.error('❌ Connection error', err);
  } finally {
    await client.end();
  }
}
