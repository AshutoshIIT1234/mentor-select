import { query } from '../../lib/db';
import { CHAPTERS } from '../../lib/chapters';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    // Clear existing chapters (optional)
    await query('DELETE FROM chapters');

    // Prepare chapters for insertion
    let count = 0;
    
    for (const [subject, chapters] of Object.entries(CHAPTERS)) {
      for (const chapter of chapters) {
        await query(
          `INSERT INTO chapters (subject, chapter, is_assigned, assigned_to, assigned_at)
           VALUES ($1, $2, $3, $4, $5)
           ON CONFLICT (subject, chapter) DO NOTHING`,
          [subject, chapter, false, null, null]
        );
        count++;
      }
    }

    res.status(200).json({ 
      message: 'Chapters seeded successfully', 
      count 
    });

  } catch (error) {
    console.error('Error seeding chapters:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
}
