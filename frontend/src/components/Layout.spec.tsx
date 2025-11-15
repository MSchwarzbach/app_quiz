import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './Layout';

// Helper function to render Layout with specific route
const renderWithRouter = (initialRoute = '/') => {
  return render(
    <MemoryRouter initialEntries={[initialRoute]}>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<div>Home Page</div>} />
          <Route path="dashboard" element={<div>Dashboard Page</div>} />
          <Route path="quiz/:id" element={<div>Quiz Page</div>} />
        </Route>
      </Routes>
    </MemoryRouter>
  );
};

describe('Layout', () => {
  describe('header rendering', () => {
    it('should render logo with icon and text', () => {
      renderWithRouter();
      
      expect(screen.getByText('🎓')).toBeInTheDocument();
      expect(screen.getByText('AI Quiz App')).toBeInTheDocument();
    });

    it('should render navigation links', () => {
      renderWithRouter();
      
      const homeLink = screen.getByRole('link', { name: /home/i });
      const dashboardLink = screen.getByRole('link', { name: /dashboard/i });
      
      expect(homeLink).toBeInTheDocument();
      expect(dashboardLink).toBeInTheDocument();
    });

    it('should have correct link hrefs', () => {
      renderWithRouter();
      
      const homeLink = screen.getByRole('link', { name: /home/i });
      const dashboardLink = screen.getByRole('link', { name: /dashboard/i });
      
      expect(homeLink).toHaveAttribute('href', '/');
      expect(dashboardLink).toHaveAttribute('href', '/dashboard');
    });
  });

  describe('navigation active state', () => {
    it('should mark Home as active on home page', () => {
      renderWithRouter('/');
      
      const homeLink = screen.getByRole('link', { name: /home/i });
      expect(homeLink).toHaveClass('active');
    });

    it('should mark Dashboard as active on dashboard page', () => {
      renderWithRouter('/dashboard');
      
      const dashboardLink = screen.getByRole('link', { name: /dashboard/i });
      expect(dashboardLink).toHaveClass('active');
    });

    it('should not mark any link as active on quiz page', () => {
      renderWithRouter('/quiz/test-id');
      
      const homeLink = screen.getByRole('link', { name: /home/i });
      const dashboardLink = screen.getByRole('link', { name: /dashboard/i });
      
      expect(homeLink).not.toHaveClass('active');
      expect(dashboardLink).not.toHaveClass('active');
    });
  });

  describe('footer rendering', () => {
    it('should render footer with copyright text', () => {
      renderWithRouter();
      
      expect(screen.getByText(/© 2025 AI Quiz App/i)).toBeInTheDocument();
      expect(screen.getByText(/Built for learning AI development/i)).toBeInTheDocument();
    });
  });

  describe('content rendering', () => {
    it('should render home page content', () => {
      renderWithRouter('/');
      
      expect(screen.getByText('Home Page')).toBeInTheDocument();
    });

    it('should render dashboard page content', () => {
      renderWithRouter('/dashboard');
      
      expect(screen.getByText('Dashboard Page')).toBeInTheDocument();
    });

    it('should render quiz page content', () => {
      renderWithRouter('/quiz/test-id');
      
      expect(screen.getByText('Quiz Page')).toBeInTheDocument();
    });
  });

  describe('structure', () => {
    it('should have correct CSS classes', () => {
      const { container } = renderWithRouter();
      
      expect(container.querySelector('.layout')).toBeInTheDocument();
      expect(container.querySelector('.header')).toBeInTheDocument();
      expect(container.querySelector('.nav')).toBeInTheDocument();
      expect(container.querySelector('.logo')).toBeInTheDocument();
      expect(container.querySelector('.nav-links')).toBeInTheDocument();
      expect(container.querySelector('.main')).toBeInTheDocument();
      expect(container.querySelector('.footer')).toBeInTheDocument();
    });

    it('should have container divs', () => {
      const { container } = renderWithRouter();
      
      const containers = container.querySelectorAll('.container');
      expect(containers.length).toBeGreaterThanOrEqual(3); // header, main, footer
    });
  });

  describe('logo link', () => {
    it('should link to home page', () => {
      renderWithRouter('/dashboard');
      
      const logoLink = screen.getByRole('link', { name: /ai quiz app/i });
      expect(logoLink).toHaveAttribute('href', '/');
    });

    it('should have logo classes', () => {
      const { container } = renderWithRouter();
      
      expect(container.querySelector('.logo-icon')).toBeInTheDocument();
      expect(container.querySelector('.logo-text')).toBeInTheDocument();
    });
  });

  describe('accessibility', () => {
    it('should have semantic HTML elements', () => {
      const { container } = renderWithRouter();
      
      expect(container.querySelector('header')).toBeInTheDocument();
      expect(container.querySelector('nav')).toBeInTheDocument();
      expect(container.querySelector('main')).toBeInTheDocument();
      expect(container.querySelector('footer')).toBeInTheDocument();
    });

    it('should have navigation role', () => {
      renderWithRouter();
      
      const nav = screen.getByRole('navigation');
      expect(nav).toBeInTheDocument();
    });
  });
});

