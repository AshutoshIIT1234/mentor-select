import { query } from '../../lib/db';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    console.log('🗑️  Dropping existing tables...');
    
    // Drop tables in correct order (chapters first due to foreign key)
    await query('DROP TABLE IF EXISTS chapters CASCADE');
    await query('DROP TABLE IF EXISTS mentors CASCADE');
    
    console.log('✅ Old tables dropped');
    
    // Now create fresh tables
    console.log('📝 Creating mentors table...');
    await query(`
      CREATE TABLE mentors (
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
    
    console.log('📝 Creating chapters table...');
    await query(`
      CREATE TABLE chapters (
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
    
    console.log('📝 Creating indexes...');
    await query('CREATE INDEX idx_chapters_subject ON chapters(subject)');
    await query('CREATE INDEX idx_chapters_assigned ON chapters(is_assigned)');
    await query('CREATE INDEX idx_mentors_exam ON mentors(exam)');
    await query('CREATE INDEX idx_mentors_subject ON mentors(subject)');
    await query('CREATE UNIQUE INDEX idx_mentors_email ON mentors(email)');
    await query('CREATE UNIQUE INDEX idx_mentors_contact ON mentors(contact)');
    
    console.log('✅ Database reset and initialized successfully');
    
    res.status(200).json({ 
      message: 'Database reset and initialized successfully',
      tables: ['mentors', 'chapters'],
      note: 'Now seed the chapters using /api/seed-chapters'
    });
  } catch (error) {
    console.error('Error resetting database:', error);
    res.status(500).json({ 
      message: 'Failed to reset database', 
      error: error.message 
    });
  }
}
