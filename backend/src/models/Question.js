const mongoose = require('mongoose');

const testCaseSchema = new mongoose.Schema({
  input: {
    type: String,
    required: true
  },
  expectedOutput: {
    type: String,
    required: true
  },
  isHidden: {
    type: Boolean,
    default: false
  }
});

const solutionSchema = new mongoose.Schema({
  language: {
    type: String,
    required: true,
    enum: ['c', 'cpp', 'python', 'java', 'javascript', 'go', 'rust']
  },
  code: {
    type: String,
    required: true
  },
  explanation: {
    type: String,
    required: true
  },
  timeComplexity: String,
  spaceComplexity: String
});

const questionSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: 200
  },
  slug: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  description: {
    type: String,
    required: true,
    maxlength: 5000
  },
  difficulty: {
    type: String,
    required: true,
    enum: ['Easy', 'Medium', 'Hard']
  },
  category: {
    type: String,
    required: true,
    enum: [
      'Arrays', 'Strings', 'Linked Lists', 'Trees', 'Graphs',
      'Dynamic Programming', 'Sorting & Searching', 'Hash Tables',
      'Stacks & Queues', 'Heaps', 'Tries', 'Backtracking', 'Greedy', 'Math'
    ]
  },
  tags: [{
    type: String,
    trim: true
  }],
  companies: [{
    type: String,
    trim: true
  }],
  testCases: [testCaseSchema],
  solutions: [solutionSchema],
  hints: [{
    type: String,
    maxlength: 500
  }],
  constraints: {
    type: String,
    maxlength: 1000
  },
  examples: [{
    input: String,
    output: String,
    explanation: String
  }],
  followUp: {
    type: String,
    maxlength: 1000
  },
  relatedQuestions: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Question'
  }],
  isPremium: {
    type: Boolean,
    default: false
  },
  isActive: {
    type: Boolean,
    default: true
  },
  likes: {
    type: Number,
    default: 0
  },
  dislikes: {
    type: Number,
    default: 0
  },
  submissions: {
    type: Number,
    default: 0
  },
  acceptedSubmissions: {
    type: Number,
    default: 0
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for acceptance rate
questionSchema.virtual('acceptanceRate').get(function() {
  if (this.submissions === 0) return 0;
  return Math.round((this.acceptedSubmissions / this.submissions) * 100);
});

// Indexes for better query performance
questionSchema.index({ category: 1, difficulty: 1 });
questionSchema.index({ tags: 1 });
questionSchema.index({ companies: 1 });
questionSchema.index({ slug: 1 });
questionSchema.index({ isActive: 1 });

// Pre-save middleware to generate slug
questionSchema.pre('save', function(next) {
  if (this.isModified('title')) {
    this.slug = this.title
      .toLowerCase()
      .replace(/[^a-zA-Z0-9\s]/g, '')
      .replace(/\s+/g, '-')
      .trim();
  }
  next();
});

module.exports = mongoose.model('Question', questionSchema);
