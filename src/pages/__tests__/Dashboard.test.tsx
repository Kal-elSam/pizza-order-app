import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { PizzaProvider, usePizza } from '@/context/PizzaContext';
import Dashboard from '../Dashboard';
import React from 'react';

const TestWrapper = ({ children }: { children: React.ReactNode }) => (
  <BrowserRouter>
    <PizzaProvider>{children}</PizzaProvider>
  </BrowserRouter>
);

describe('Dashboard', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  describe('Rendering', () => {
    it('should render hero section with title', () => {
      render(
        <TestWrapper>
          <Dashboard />
        </TestWrapper>
      );

      expect(screen.getByText('Bella Pizza Menu')).toBeInTheDocument();
    });

    it('should render filter bar', () => {
      render(
        <TestWrapper>
          <Dashboard />
        </TestWrapper>
      );

      expect(
        screen.getByPlaceholderText('Search pizzas...')
      ).toBeInTheDocument();
    });

    it('should render pizza cards', () => {
      const TestComponent = () => {
        const { pizzas } = usePizza();
        return (
          <>
            <Dashboard />
            <div data-testid="pizza-count">{pizzas.length}</div>
          </>
        );
      };

      render(
        <TestWrapper>
          <TestComponent />
        </TestWrapper>
      );

      expect(screen.getByTestId('pizza-count')).toHaveTextContent(/\d+/);
    });

    it('should render order summary', () => {
      render(
        <TestWrapper>
          <Dashboard />
        </TestWrapper>
      );

      expect(screen.getByText(/your cart/i)).toBeInTheDocument();
    });

    it('should render charts section', () => {
      render(
        <TestWrapper>
          <Dashboard />
        </TestWrapper>
      );

      expect(screen.getByText('Analytics')).toBeInTheDocument();
    });
  });

  describe('Pizza Filtering', () => {
    it('should display filtered pizzas when filters are applied', () => {
      const TestComponent = () => {
        const { dispatch, filteredPizzas } = usePizza();
        React.useEffect(() => {
          dispatch({
            type: 'SET_FILTERS',
            payload: { search: 'Margherita' },
          });
        }, [dispatch]);
        return (
          <>
            <Dashboard />
            <div data-testid="filtered-count">{filteredPizzas.length}</div>
          </>
        );
      };

      render(
        <TestWrapper>
          <TestComponent />
        </TestWrapper>
      );

      expect(screen.getByTestId('filtered-count')).toHaveTextContent('1');
    });

    it('should show count of filtered pizzas', () => {
      render(
        <TestWrapper>
          <Dashboard />
        </TestWrapper>
      );

      expect(screen.getByText(/showing/i)).toBeInTheDocument();
    });

    it('should display empty state when no pizzas match filters', () => {
      const TestComponent = () => {
        const { dispatch } = usePizza();
        React.useEffect(() => {
          dispatch({
            type: 'SET_FILTERS',
            payload: { search: 'NonExistentPizza12345' },
          });
        }, [dispatch]);
        return <Dashboard />;
      };

      render(
        <TestWrapper>
          <TestComponent />
        </TestWrapper>
      );

      expect(screen.getByText('No pizzas found')).toBeInTheDocument();
    });
  });

  describe('Integration', () => {
    it('should integrate with order summary', () => {
      render(
        <TestWrapper>
          <Dashboard />
        </TestWrapper>
      );

      expect(screen.getByText(/your cart/i)).toBeInTheDocument();
    });

    it('should display charts with order data', () => {
      render(
        <TestWrapper>
          <Dashboard />
        </TestWrapper>
      );

      expect(screen.getByText('Order Distribution')).toBeInTheDocument();
      expect(screen.getByText('Menu Prices')).toBeInTheDocument();
    });
  });
});

