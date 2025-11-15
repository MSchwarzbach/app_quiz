export const Messages = {
  ERROR: {
    QUIZ_NOT_FOUND: 'Quiz not found',
    INVALID_QUIZ_ID: 'Invalid quiz ID',
    INVALID_ANSWERS: 'Invalid answers provided',
    ANSWERS_LENGTH_MISMATCH: 'Number of answers does not match number of questions',
    USER_NOT_FOUND: 'User not found',
    INVALID_USER_ID: 'Invalid user ID',
    INTERNAL_SERVER_ERROR: 'Internal server error',
  },
  SUCCESS: {
    QUIZ_RETRIEVED: 'Quiz retrieved successfully',
    QUIZ_LIST_RETRIEVED: 'Quiz list retrieved successfully',
    QUIZ_SUBMITTED: 'Quiz submitted successfully',
    USER_CREATED: 'User created successfully',
    PROGRESS_RETRIEVED: 'User progress retrieved successfully',
  },
  FEEDBACK: {
    EXCELLENT: 'Excellent! You have mastered this topic!',
    GOOD: 'Good job! You are getting there!',
    KEEP_PRACTICING: 'Keep practicing! You can do better!',
    NEEDS_REVIEW: 'Needs review. Consider going through the materials again.',
  },
} as const;

