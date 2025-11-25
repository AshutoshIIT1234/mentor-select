import { query } from '../../lib/db';

export default async function handler(req, res) {
  if (req.method !== 'DELETE' && req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    console.log('🗑️  Deleting all chapters data...');
    
    // Delete all chapters
    const result = await query('DELETE FROM chapters');
    
    console.log(`✅ Deleted ${result.rowCount} chapters`);
    
    res.status(200).json({ 
      message: 'All chapters deleted successfully',
      deletedCount: result.rowCount
    });
  } catch (error) {
    console.error('Error deleting chapters:', error);
    res.status(500).json({ 
      message: 'Failed to delete chapters', 
      error: error.message 
    });
  }
}
