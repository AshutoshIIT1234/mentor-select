import { query } from '../../lib/db';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const { page = 1, limit = 10, exam, subject, status } = req.query;

    // Build filter conditions
    const conditions = [];
    const params = [];
    let paramCount = 1;

    if (exam) {
      conditions.push(`exam = $${paramCount++}`);
      params.push(exam);
    }
    if (subject) {
      conditions.push(`subject = $${paramCount++}`);
      params.push(subject);
    }
    if (status) {
      conditions.push(`status = $${paramCount++}`);
      params.push(status);
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

    // Calculate pagination
    const offset = (parseInt(page) - 1) * parseInt(limit);

    // Fetch mentors with pagination
    const mentorsResult = await query(
      `SELECT * FROM mentors
       ${whereClause}
       ORDER BY created_at DESC
       LIMIT $${paramCount} OFFSET $${paramCount + 1}`,
      [...params, parseInt(limit), offset]
    );

    // Get total count
    const countResult = await query(
      `SELECT COUNT(*) as total FROM mentors ${whereClause}`,
      params
    );

    const totalCount = parseInt(countResult.rows[0].total);

    // Transform data to match frontend expectations
    const mentors = mentorsResult.rows.map(row => ({
      _id: row.id,
      name: row.name,
      college: row.college,
      email: row.email,
      contact: row.contact,
      exam: row.exam,
      subject: row.subject,
      selectedChapters: row.selected_chapters,
      status: row.status,
      createdAt: row.created_at,
      updatedAt: row.updated_at
    }));

    res.status(200).json({
      mentors,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(totalCount / parseInt(limit)),
        totalCount,
        limit: parseInt(limit)
      }
    });

  } catch (error) {
    console.error('Error fetching mentors:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
}
