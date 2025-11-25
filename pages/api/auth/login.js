import { query } from '../../../lib/db';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: 'Email is required' });
    }

    // Find mentor by email
    const result = await query(
      'SELECT * FROM mentors WHERE email = $1',
      [email.toLowerCase().trim()]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({ message: 'Email not found. Please register first.' });
    }

    const mentor = result.rows[0];

    // Generate JWT token
    const token = jwt.sign(
      { 
        id: mentor.id, 
        email: mentor.email,
        name: mentor.name 
      },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(200).json({
      message: 'Login successful',
      token,
      mentor: {
        id: mentor.id,
        name: mentor.name,
        email: mentor.email,
        college: mentor.college,
        exam: mentor.exam,
        subject: mentor.subject
      }
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
}
