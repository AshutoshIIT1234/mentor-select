import { query } from '../../../lib/db';

export default async function handler(req, res) {
  const { id } = req.query;

  // Validate ID
  if (!id || isNaN(parseInt(id))) {
    return res.status(400).json({ message: 'Invalid mentor ID' });
  }

  try {
    // GET - Fetch single mentor
    if (req.method === 'GET') {
      const result = await query(
        'SELECT * FROM mentors WHERE id = $1',
        [parseInt(id)]
      );

      if (result.rows.length === 0) {
        return res.status(404).json({ message: 'Mentor not found' });
      }

      const mentor = result.rows[0];
      res.status(200).json({
        _id: mentor.id,
        name: mentor.name,
        college: mentor.college,
        email: mentor.email,
        contact: mentor.contact,
        exam: mentor.exam,
        subject: mentor.subject,
        selectedChapters: mentor.selected_chapters,
        status: mentor.status,
        createdAt: mentor.created_at,
        updatedAt: mentor.updated_at
      });
    }

    // PUT - Update mentor
    else if (req.method === 'PUT') {
      const { name, college, email, contact, status } = req.body;

      // Check if mentor exists
      const checkResult = await query(
        'SELECT id FROM mentors WHERE id = $1',
        [parseInt(id)]
      );

      if (checkResult.rows.length === 0) {
        return res.status(404).json({ message: 'Mentor not found' });
      }

      // Build update query dynamically
      const updates = [];
      const params = [];
      let paramCount = 1;

      if (name) {
        updates.push(`name = $${paramCount++}`);
        params.push(name);
      }
      if (college) {
        updates.push(`college = $${paramCount++}`);
        params.push(college);
      }
      if (email) {
        updates.push(`email = $${paramCount++}`);
        params.push(email);
      }
      if (contact) {
        updates.push(`contact = $${paramCount++}`);
        params.push(contact);
      }
      if (status) {
        updates.push(`status = $${paramCount++}`);
        params.push(status);
      }

      updates.push(`updated_at = CURRENT_TIMESTAMP`);
      params.push(parseInt(id));

      const result = await query(
        `UPDATE mentors SET ${updates.join(', ')} WHERE id = $${paramCount} RETURNING *`,
        params
      );

      const mentor = result.rows[0];
      res.status(200).json({ 
        message: 'Mentor updated successfully', 
        mentor: {
          _id: mentor.id,
          name: mentor.name,
          college: mentor.college,
          email: mentor.email,
          contact: mentor.contact,
          exam: mentor.exam,
          subject: mentor.subject,
          selectedChapters: mentor.selected_chapters,
          status: mentor.status,
          createdAt: mentor.created_at,
          updatedAt: mentor.updated_at
        }
      });
    }

    // DELETE - Delete mentor and unassign chapters
    else if (req.method === 'DELETE') {
      // Check if mentor exists
      const checkResult = await query(
        'SELECT id FROM mentors WHERE id = $1',
        [parseInt(id)]
      );

      if (checkResult.rows.length === 0) {
        return res.status(404).json({ message: 'Mentor not found' });
      }

      // Unassign chapters
      await query(
        `UPDATE chapters 
         SET is_assigned = false, assigned_to = NULL, assigned_at = NULL
         WHERE assigned_to = $1`,
        [parseInt(id)]
      );

      // Delete mentor
      await query(
        'DELETE FROM mentors WHERE id = $1',
        [parseInt(id)]
      );

      res.status(200).json({ 
        message: 'Mentor deleted successfully and chapters unassigned' 
      });
    }

    else {
      res.status(405).json({ message: 'Method not allowed' });
    }

  } catch (error) {
    console.error('Error handling mentor request:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
}
