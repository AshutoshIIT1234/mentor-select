import { query } from '../../lib/db';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const { subject } = req.query;

    if (!subject) {
      return res.status(400).json({ message: 'Subject is required' });
    }

    // Validate subject
    const validSubjects = ['JEE Physics', 'JEE Chemistry', 'JEE Mathematics', 'NEET Physics', 'NEET Chemistry', 'NEET Biology'];
    if (!validSubjects.includes(subject)) {
      return res.status(400).json({ message: 'Invalid subject' });
    }

    // Fetch chapters for the subject
    const result = await query(
      `SELECT id, subject, chapter, is_assigned, assigned_to, assigned_at
       FROM chapters
       WHERE subject = $1
       ORDER BY chapter ASC`,
      [subject]
    );

    // Transform to match frontend expectations
    const chapters = result.rows.map(row => ({
      _id: row.id,
      subject: row.subject,
      chapter: row.chapter,
      isAssigned: row.is_assigned,
      assignedTo: row.assigned_to,
      assignedAt: row.assigned_at
    }));

    res.status(200).json(chapters);
  } catch (error) {
    console.error('Error fetching chapters:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
}
