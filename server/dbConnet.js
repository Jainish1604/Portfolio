import pg from 'pg';
import dotenv from 'dotenv';


dotenv.config({ path: './server/.env' });

const { Pool } = pg;

const connect = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASS,
  port: process.env.DB_PORT,
});

export default connect;