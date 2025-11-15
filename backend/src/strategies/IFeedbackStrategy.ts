export interface IFeedbackStrategy {
  getFeedback(percentage: number): string;
}

