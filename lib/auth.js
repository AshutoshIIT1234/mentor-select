import jwt from 'jsonwebtoken';
import { query } from './db';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

export function verifyToken(token) {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (error) {
    return null;
  }
}

export function generateToken(payload) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' });
}

export async function authenticateRequest(req) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return { authenticated: false, error: 'No token provided' };
  }

  const token = authHeader.split(' ')[1];
  const decoded = verifyToken(token);

  if (!decoded) {
    return { authenticated: false, error: 'Invalid or expired token' };
  }

  // Get mentor details from database
  const result = await query(
    'SELECT id, name, email, college, exam, subject FROM mentors WHERE id = $1',
    [decoded.id]
  );

  if (result.rows.length === 0) {
    return { authenticated: false, error: 'User not found' };
  }

  return { authenticated: true, user: result.rows[0] };
}

export function requireAuth(handler) {
  return async (req, res) => {
    const auth = await authenticateRequest(req);

    if (!auth.authenticated) {
      return res.status(401).json({ message: auth.error || 'Unauthorized' });
    }

    // Attach user to request
    req.user = auth.user;
    return handler(req, res);
  };
}
