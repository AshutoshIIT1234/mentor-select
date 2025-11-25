import mongoose from 'mongoose';

const ChapterSchema = new mongoose.Schema({
  subject: {
    type: String,
    required: [true, 'Please provide subject'],
    enum: ['Physics', 'Chemistry', 'Mathematics', 'Biology']
  },
  chapter: {
    type: String,
    required: [true, 'Please provide chapter name'],
    trim: true
  },
  isAssigned: {
    type: Boolean,
    default: false
  },
  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Mentor',
    default: null
  },
  assignedAt: {
    type: Date,
    default: null
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Create compound index for subject and chapter to ensure uniqueness
ChapterSchema.index({ subject: 1, chapter: 1 }, { unique: true });

// Prevent model recompilation in development
export default mongoose.models.Chapter || mongoose.model('Chapter', ChapterSchema);
