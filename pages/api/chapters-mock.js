import { CHAPTERS } from '../../lib/chapters';

// In-memory storage
let mockChapters = [];

// Initialize mock data
function initMockData() {
  if (mockChapters.length === 0) {
    let id = 1;
    for (const [subject, chapters] of Object.entries(CHAPTERS)) {
      for (const chapter of chapters) {
        mockChapters.push({
          _id: id++,
          subject,
          chapter,
          isAssigned: false,
          assignedTo: null
        });
      }
    }
  }
}

export default function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    initMockData();
    const { subject } = req.query;

    if (!subject) {
      return res.status(400).json({ message: 'Subject is required' });
    }

    const chapters = mockChapters.filter(ch => 
      ch.subject === subject
    );

    res.status(200).json(chapters);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
}

export { mockChapters };
