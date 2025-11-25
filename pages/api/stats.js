import { query } from '../../lib/db';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    // Get chapter statistics
    const chapterStats = await query(`
      SELECT 
        COUNT(*) as total_chapters,
        SUM(CASE WHEN is_assigned = true THEN 1 ELSE 0 END) as assigned_chapters,
        SUM(CASE WHEN is_assigned = false THEN 1 ELSE 0 END) as available_chapters
      FROM chapters
    `);

    // Get mentor statistics
    const mentorStats = await query(`
      SELECT 
        COUNT(*) as total_mentors,
        SUM(CASE WHEN status = 'active' THEN 1 ELSE 0 END) as active_mentors
      FROM mentors
    `);

    // Get subject-wise statistics
    const subjectStatsResult = await query(`
      SELECT 
        subject as _id,
        COUNT(*) as total,
        SUM(CASE WHEN is_assigned = true THEN 1 ELSE 0 END) as assigned,
        SUM(CASE WHEN is_assigned = false THEN 1 ELSE 0 END) as available
      FROM chapters
      GROUP BY subject
      ORDER BY subject
    `);

    // Get exam-wise mentor count
    const examStatsResult = await query(`
      SELECT 
        exam as _id,
        COUNT(*) as count
      FROM mentors
      GROUP BY exam
    `);

    res.status(200).json({
      totalChapters: parseInt(chapterStats.rows[0].total_chapters),
      assignedChapters: parseInt(chapterStats.rows[0].assigned_chapters),
      availableChapters: parseInt(chapterStats.rows[0].available_chapters),
      totalMentors: parseInt(mentorStats.rows[0].total_mentors),
      activeMentors: parseInt(mentorStats.rows[0].active_mentors),
      subjectStats: subjectStatsResult.rows,
      examStats: examStatsResult.rows
    });

  } catch (error) {
    console.error('Error fetching stats:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
}
