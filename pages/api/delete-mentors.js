import { query } from '../../lib/db';

export default async function handler(req, res) {
  if (req.method !== 'DELETE' && req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    console.log('🗑️  Deleting all mentors data...');
    
    // First, unassign all chapters
    await query('UPDATE chapters SET is_assigned = FALSE, assigned_to = NULL, assigned_at = NULL');
    
    // Then delete all mentors
    const result = await query('DELETE FROM mentors');
    
    console.log(`✅ Deleted ${result.rowCount} mentors and unassigned all chapters`);
    
    res.status(200).json({ 
      message: 'All mentors deleted successfully',
      deletedCount: result.rowCount
    });
  } catch (error) {
    console.error('Error deleting mentors:', error);
    res.status(500).json({ 
      message: 'Failed to delete mentors', 
      error: error.message 
    });
  }
}
