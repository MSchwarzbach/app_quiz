import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ProgressBar } from './ProgressBar';

describe('ProgressBar', () => {
  describe('rendering', () => {
    it('should display current and total questions', () => {
      render(<ProgressBar current={3} total={10} />);
      
      expect(screen.getByText('Question 3 of 10')).toBeInTheDocument();
    });

    it('should display first question correctly', () => {
      render(<ProgressBar current={1} total={5} />);
      
      expect(screen.getByText('Question 1 of 5')).toBeInTheDocument();
    });

    it('should display last question correctly', () => {
      render(<ProgressBar current={10} total={10} />);
      
      expect(screen.getByText('Question 10 of 10')).toBeInTheDocument();
    });
  });

  describe('progress bar width', () => {
    it('should have 0% width at start', () => {
      const { container } = render(<ProgressBar current={0} total={10} />);
      const progressFill = container.querySelector('.progress-bar-fill');
      
      expect(progressFill).toHaveStyle({ width: '0%' });
    });

    it('should have 50% width at halfway', () => {
      const { container } = render(<ProgressBar current={5} total={10} />);
      const progressFill = container.querySelector('.progress-bar-fill');
      
      expect(progressFill).toHaveStyle({ width: '50%' });
    });

    it('should have 100% width at completion', () => {
      const { container } = render(<ProgressBar current={10} total={10} />);
      const progressFill = container.querySelector('.progress-bar-fill');
      
      expect(progressFill).toHaveStyle({ width: '100%' });
    });

    it('should calculate percentage correctly for different values', () => {
      const { container, rerender } = render(<ProgressBar current={1} total={4} />);
      let progressFill = container.querySelector('.progress-bar-fill');
      
      expect(progressFill).toHaveStyle({ width: '25%' });

      rerender(<ProgressBar current={3} total={4} />);
      progressFill = container.querySelector('.progress-bar-fill');
      expect(progressFill).toHaveStyle({ width: '75%' });
    });
  });

  describe('edge cases', () => {
    it('should handle single question quiz', () => {
      render(<ProgressBar current={1} total={1} />);
      
      expect(screen.getByText('Question 1 of 1')).toBeInTheDocument();
    });

    it('should handle large numbers', () => {
      render(<ProgressBar current={50} total={100} />);
      
      expect(screen.getByText('Question 50 of 100')).toBeInTheDocument();
    });
  });

  describe('structure', () => {
    it('should have correct CSS classes', () => {
      const { container } = render(<ProgressBar current={3} total={10} />);
      
      expect(container.querySelector('.progress-container')).toBeInTheDocument();
      expect(container.querySelector('.progress-text')).toBeInTheDocument();
      expect(container.querySelector('.progress-bar')).toBeInTheDocument();
      expect(container.querySelector('.progress-bar-fill')).toBeInTheDocument();
    });
  });
});

