import { query } from '../../lib/db';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const { email, contact } = req.body;

    if (!email || !contact) {
      return res.status(400).json({ message: 'Email and contact are required' });
    }

    // Check if email already exists
    const emailCheck = await query(
      'SELECT id FROM mentors WHERE email = $1',
      [email.toLowerCase().trim()]
    );

    if (emailCheck.rows.length > 0) {
      return res.status(400).json({ 
        message: 'This email is already registered. Please use a different email or login if you already have an account.' 
      });
    }

    // Check if contact already exists
    const contactCheck = await query(
      'SELECT id FROM mentors WHERE contact = $1',
      [contact]
    );

    if (contactCheck.rows.length > 0) {
      return res.status(400).json({ 
        message: 'This contact number is already registered. Please use a different contact number.' 
      });
    }

    res.status(200).json({ 
      message: 'Email and contact are available',
      available: true
    });

  } catch (error) {
    console.error('Duplicate check error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
}
