import { query } from '../../../lib/db';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    // Get token from Authorization header
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'No token provided' });
    }

    const token = authHeader.split(' ')[1];

    // Verify token
    const decoded = jwt.verify(token, JWT_SECRET);

    // Get mentor details
    const result = await query(
      `SELECT m.id, m.name, m.college, m.email, m.contact, m.exam, m.subject, 
              m.selected_chapters, m.status, m.created_at,
              array_agg(c.chapter) as assigned_chapters
       FROM mentors m
       LEFT JOIN chapters c ON c.assigned_to = m.id
       WHERE m.id = $1
       GROUP BY m.id`,
      [decoded.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Mentor not found' });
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
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({ message: 'Invalid token' });
    }
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ message: 'Token expired' });
    }
    console.error('Auth error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
}
