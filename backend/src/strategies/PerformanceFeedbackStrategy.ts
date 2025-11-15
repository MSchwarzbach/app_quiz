import { Messages } from '@/constants';
import type { IFeedbackStrategy } from './IFeedbackStrategy';

interface FeedbackThreshold {
  threshold: number;
  message: string;
}

export class PerformanceFeedbackStrategy implements IFeedbackStrategy {
  private readonly feedbackThresholds: FeedbackThreshold[] = [
    { threshold: 90, message: Messages.FEEDBACK.EXCELLENT },
    { threshold: 70, message: Messages.FEEDBACK.GOOD },
    { threshold: 50, message: Messages.FEEDBACK.KEEP_PRACTICING },
    { threshold: 0, message: Messages.FEEDBACK.NEEDS_REVIEW },
  ];

  getFeedback(percentage: number): string {
    const feedback = this.feedbackThresholds.find(
      (item) => percentage >= item.threshold
    );
    
    return feedback?.message ?? Messages.FEEDBACK.NEEDS_REVIEW;
  }
}

