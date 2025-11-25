import { query } from '../../../lib/db';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const { name, college, email, contact, exam, subject, selectedChapters } = req.body;

    // Validation
    if (!name || !college || !email || !contact || !exam || !subject || !selectedChapters || selectedChapters.length === 0) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    if (selectedChapters.length > 4) {
      return res.status(400).json({ message: 'Maximum 4 chapters allowed' });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: 'Invalid email format' });
    }

    // Check if email already exists
    const emailCheck = await query(
      'SELECT id FROM mentors WHERE email = $1',
      [email]
    );

    if (emailCheck.rows.length > 0) {
      return res.status(400).json({ 
        message: 'This email is already registered. Please login instead.' 
      });
    }

    // Check if contact already exists
    const contactCheck = await query(
      'SELECT id FROM mentors WHERE contact = $1',
      [contact]
    );

    if (contactCheck.rows.length > 0) {
      return res.status(400).json({ 
        message: 'This contact number is already registered.' 
      });
    }

    // Check if chapters are available
    const chaptersCheck = await query(
      `SELECT COUNT(*) as count FROM chapters
       WHERE subject = $1 AND chapter = ANY($2) AND is_assigned = false`,
      [subject, selectedChapters]
    );

    if (parseInt(chaptersCheck.rows[0].count) !== selectedChapters.length) {
      return res.status(400).json({ 
        message: 'Some selected chapters are already assigned or do not exist' 
      });
    }

    // Create mentor without password
    const mentorResult = await query(
      `INSERT INTO mentors (name, college, email, contact, exam, subject, selected_chapters, status)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       RETURNING *`,
      [name, college, email, contact, exam, subject, selectedChapters, 'active']
    );

    const mentor = mentorResult.rows[0];

    // Update chapters as assigned
    await query(
      `UPDATE chapters
       SET is_assigned = true, assigned_to = $1, assigned_at = CURRENT_TIMESTAMP
       WHERE subject = $2 AND chapter = ANY($3)`,
      [mentor.id, subject, selectedChapters]
    );

    res.status(201).json({ 
      message: 'Registration successful!',
      mentor: {
        id: mentor.id,
        name: mentor.name,
        email: mentor.email
      }
    });

  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
}
