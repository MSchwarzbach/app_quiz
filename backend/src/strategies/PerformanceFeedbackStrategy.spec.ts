import { describe, it, expect } from 'vitest';
import { PerformanceFeedbackStrategy } from './PerformanceFeedbackStrategy';
import { Messages } from '@/constants';

describe('PerformanceFeedbackStrategy', () => {
  const strategy = new PerformanceFeedbackStrategy();

  describe('getFeedback', () => {
    it('should return excellent feedback for 90% or higher', () => {
      expect(strategy.getFeedback(90)).toBe(Messages.FEEDBACK.EXCELLENT);
      expect(strategy.getFeedback(95)).toBe(Messages.FEEDBACK.EXCELLENT);
      expect(strategy.getFeedback(100)).toBe(Messages.FEEDBACK.EXCELLENT);
    });

    it('should return good feedback for 70-89%', () => {
      expect(strategy.getFeedback(70)).toBe(Messages.FEEDBACK.GOOD);
      expect(strategy.getFeedback(80)).toBe(Messages.FEEDBACK.GOOD);
      expect(strategy.getFeedback(89)).toBe(Messages.FEEDBACK.GOOD);
    });

    it('should return keep practicing feedback for 50-69%', () => {
      expect(strategy.getFeedback(50)).toBe(Messages.FEEDBACK.KEEP_PRACTICING);
      expect(strategy.getFeedback(60)).toBe(Messages.FEEDBACK.KEEP_PRACTICING);
      expect(strategy.getFeedback(69)).toBe(Messages.FEEDBACK.KEEP_PRACTICING);
    });

    it('should return needs review feedback for below 50%', () => {
      expect(strategy.getFeedback(0)).toBe(Messages.FEEDBACK.NEEDS_REVIEW);
      expect(strategy.getFeedback(25)).toBe(Messages.FEEDBACK.NEEDS_REVIEW);
      expect(strategy.getFeedback(49)).toBe(Messages.FEEDBACK.NEEDS_REVIEW);
    });

    it('should handle edge cases correctly', () => {
      expect(strategy.getFeedback(89.9)).toBe(Messages.FEEDBACK.GOOD);
      expect(strategy.getFeedback(90.1)).toBe(Messages.FEEDBACK.EXCELLENT);
      expect(strategy.getFeedback(-10)).toBe(Messages.FEEDBACK.NEEDS_REVIEW);
    });
  });
});

