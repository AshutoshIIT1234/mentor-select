import { Pool } from '@neondatabase/serverless';

let pool;

export function getPool() {
  if (!pool) {
    pool = new Pool({ connectionString: process.env.DATABASE_URL });
  }
  return pool;
}

export async function query(text, params) {
  const pool = getPool();
  const start = Date.now();
  try {
    const res = await pool.query(text, params);
    const duration = Date.now() - start;
    console.log('Executed query', { text, duration, rows: res.rowCount });
    return res;
  } catch (error) {
    console.error('Database query error:', error);
    throw error;
  }
}

// Initialize database tables
export async function initDatabase() {
  if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL is not defined in .env.local');
  }

  if (process.env.DATABASE_URL.includes('prisma_migrate_shadow_db')) {
    throw new Error('You are using a Prisma shadow database URL. Please use your actual Neon database connection string. See FIX_DATABASE_CONNECTION.md for help.');
  }

  const pool = getPool();
  
  try {
    // Test connection first
    await pool.query('SELECT 1');
    console.log('✅ Database connection successful');

    // Create mentors table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS mentors (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        college VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL UNIQUE,
        contact VARCHAR(50) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL,
        exam VARCHAR(10) NOT NULL CHECK (exam IN ('JEE', 'NEET')),
        subject VARCHAR(50) NOT NULL CHECK (subject IN ('JEE Physics', 'JEE Chemistry', 'JEE Mathematics', 'NEET Physics', 'NEET Chemistry', 'NEET Biology')),
        selected_chapters TEXT[] NOT NULL,
        status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'pending')),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Create chapters table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS chapters (
        id SERIAL PRIMARY KEY,
        subject VARCHAR(50) NOT NULL CHECK (subject IN ('JEE Physics', 'JEE Chemistry', 'JEE Mathematics', 'NEET Physics', 'NEET Chemistry', 'NEET Biology')),
        chapter VARCHAR(255) NOT NULL,
        is_assigned BOOLEAN DEFAULT FALSE,
        assigned_to INTEGER REFERENCES mentors(id) ON DELETE SET NULL,
        assigned_at TIMESTAMP,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        UNIQUE(subject, chapter)
      )
    `);

    // Create index for faster queries
    await pool.query(`
      CREATE INDEX IF NOT EXISTS idx_chapters_subject ON chapters(subject)
    `);
    
    await pool.query(`
      CREATE INDEX IF NOT EXISTS idx_chapters_assigned ON chapters(is_assigned)
    `);

    await pool.query(`
      CREATE INDEX IF NOT EXISTS idx_mentors_exam ON mentors(exam)
    `);

    await pool.query(`
      CREATE INDEX IF NOT EXISTS idx_mentors_subject ON mentors(subject)
    `);

    await pool.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS idx_mentors_email ON mentors(email)
    `);

    await pool.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS idx_mentors_contact ON mentors(contact)
    `);

    console.log('✅ Database tables initialized successfully');
  } catch (error) {
    console.error('Error initializing database:', error);
    throw error;
  }
}
