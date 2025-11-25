const { query } = require('./lib/db');

async function deleteAllChapters() {
  try {
    console.log('🗑️  Deleting all chapters data...');
    
    const result = await query('DELETE FROM chapters');
    
    console.log(`✅ Successfully deleted ${result.rowCount} chapters`);
    process.exit(0);
  } catch (error) {
    console.error('❌ Error deleting chapters:', error.message);
    process.exit(1);
  }
}

deleteAllChapters();
