import mongoose from 'mongoose';

const MentorSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide mentor name'],
    trim: true
  },
  college: {
    type: String,
    required: [true, 'Please provide college name'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Please provide email'],
    trim: true,
    lowercase: true
  },
  contact: {
    type: String,
    required: [true, 'Please provide contact number'],
    trim: true
  },
  exam: {
    type: String,
    required: [true, 'Please select exam'],
    enum: ['JEE', 'NEET']
  },
  subject: {
    type: String,
    required: [true, 'Please select subject'],
    enum: ['Physics', 'Chemistry', 'Mathematics', 'Biology']
  },
  selectedChapters: [{
    type: String,
    required: true
  }],
  status: {
    type: String,
    enum: ['active', 'inactive', 'pending'],
    default: 'active'
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update the updatedAt timestamp before saving
MentorSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Prevent model recompilation in development
export default mongoose.models.Mentor || mongoose.model('Mentor', MentorSchema);
