import { mockChapters } from './chapters-mock';

// In-memory mentor storage
let mockMentors = [];
let mentorIdCounter = 1;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const { name, college, contact, exam, subject, selectedChapters } = req.body;

    if (!name || !college || !contact || !exam || !subject || !selectedChapters || selectedChapters.length === 0) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    if (selectedChapters.length > 4) {
      return res.status(400).json({ message: 'Maximum 4 chapters allowed' });
    }

    const mentor = {
      _id: mentorIdCounter++,
      name,
      college,
      contact,
      exam,
      subject,
      selectedChapters,
      createdAt: new Date()
    };

    mockMentors.push(mentor);

    // Mark chapters as assigned
    mockChapters.forEach(ch => {
      if (ch.subject === subject && selectedChapters.includes(ch.chapter)) {
        ch.isAssigned = true;
        ch.assignedTo = mentor._id;
      }
    });

    // Send response immediately
    res.status(201).json({ message: 'Mentor registered successfully', mentor });

    // Send emails asynchronously (non-blocking)
    setImmediate(async () => {
      try {
        // Send email to mentor
        await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3001'}/api/send-email`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            type: 'mentor',
            mentorData: mentor
          })
        });

        // Send email to admin
        await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3001'}/api/send-email`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            type: 'admin',
            mentorData: mentor
          })
        });
      } catch (emailError) {
        console.error('Email sending failed:', emailError);
        // Email failure doesn't affect registration
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
}
