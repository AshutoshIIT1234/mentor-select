import { query } from '../../lib/db';
import { CHAPTERS_PAIRED } from '../../lib/chapters-paired';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    console.log('🌱 Seeding paired chapters...');
    
    let totalInserted = 0;
    
    for (const [subject, chapters] of Object.entries(CHAPTERS_PAIRED)) {
      console.log(`📚 Inserting ${chapters.length} chapters for ${subject}...`);
      
      for (const chapter of chapters) {
        await query(
          `INSERT INTO chapters (subject, chapter, is_assigned)
           VALUES ($1, $2, FALSE)
           ON CONFLICT (subject, chapter) DO NOTHING`,
          [subject, chapter]
        );
        totalInserted++;
      }
    }
    
    console.log(`✅ Successfully seeded ${totalInserted} paired chapters`);
    
    res.status(200).json({ 
      message: 'Paired chapters seeded successfully',
      totalInserted,
      subjects: Object.keys(CHAPTERS_PAIRED)
    });
  } catch (error) {
    console.error('Error seeding paired chapters:', error);
    res.status(500).json({ 
      message: 'Failed to seed paired chapters', 
      error: error.message 
    });
  }
}
