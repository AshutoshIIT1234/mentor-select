import { requireAuth } from '../../lib/auth';
import { query } from '../../lib/db';

async function handler(req, res) {
  // This endpoint is protected - req.user is available
  const userId = req.user.id;

  if (req.method === 'GET') {
    try {
      // Get mentor profile with assigned chapters
      const result = await query(
        `SELECT m.id, m.name, m.college, m.email, m.contact, m.exam, m.subject, 
                m.selected_chapters, m.status, m.created_at,
                array_agg(c.chapter) as assigned_chapters
         FROM mentors m
         LEFT JOIN chapters c ON c.assigned_to = m.id
         WHERE m.id = $1
         GROUP BY m.id`,
        [userId]
      );

      if (result.rows.length === 0) {
        return res.status(404).json({ message: 'Profile not found' });
      }

      const mentor = result.rows[0];

      res.status(200).json({
        id: mentor.id,
        name: mentor.name,
        college: mentor.college,
        email: mentor.email,
        contact: mentor.contact,
        exam: mentor.exam,
        subject: mentor.subject,
        selectedChapters: mentor.selected_chapters,
        assignedChapters: mentor.assigned_chapters.filter(c => c !== null),
        status: mentor.status,
        createdAt: mentor.created_at
      });

    } catch (error) {
      console.error('Profile fetch error:', error);
      res.status(500).json({ message: 'Server error', error: error.message });
    }
  } else if (req.method === 'PUT') {
    try {
      // Update profile (only allow certain fields)
      const { name, college, contact } = req.body;

      const result = await query(
        `UPDATE mentors 
         SET name = COALESCE($1, name),
             college = COALESCE($2, college),
             contact = COALESCE($3, contact)
         WHERE id = $4
         RETURNING id, name, college, email, contact`,
        [name, college, contact, userId]
      );

      res.status(200).json({
        message: 'Profile updated successfully',
        mentor: result.rows[0]
      });

    } catch (error) {
      console.error('Profile update error:', error);
      res.status(500).json({ message: 'Server error', error: error.message });
    }
  } else {
    res.status(405).json({ message: 'Method not allowed' });
  }
}

// Wrap the handler with authentication middleware
export default requireAuth(handler);
