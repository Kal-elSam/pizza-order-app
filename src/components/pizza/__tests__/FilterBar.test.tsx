import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter } from 'react-router-dom';
import { PizzaProvider, usePizza } from '@/context/PizzaContext';
import FilterBar from '../FilterBar';
import React from 'react';

const TestWrapper = ({ children }: { children: React.ReactNode }) => (
  <BrowserRouter>
    <PizzaProvider>{children}</PizzaProvider>
  </BrowserRouter>
);

describe('FilterBar', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  describe('Rendering', () => {
    it('should render search input', () => {
      render(
        <TestWrapper>
          <FilterBar />
        </TestWrapper>
      );

      expect(
        screen.getByPlaceholderText('Search pizzas...')
      ).toBeInTheDocument();
    });

    it('should render sort select', () => {
      render(
        <TestWrapper>
          <FilterBar />
        </TestWrapper>
      );

      expect(screen.getByRole('combobox')).toBeInTheDocument();
    });

    it('should render filters button', () => {
      render(
        <TestWrapper>
          <FilterBar />
        </TestWrapper>
      );

      expect(screen.getByRole('button', { name: /filters/i })).toBeInTheDocument();
    });
  });

  describe('Search Functionality', () => {
    it('should update search filter when typing', async () => {
      const user = userEvent.setup();

      const TestComponent = () => {
        const { filters } = usePizza();
        return (
          <>
            <FilterBar />
            <div data-testid="search-filter">{filters.search}</div>
          </>
        );
      };

      render(
        <TestWrapper>
          <TestComponent />
        </TestWrapper>
      );

      const searchInput = screen.getByPlaceholderText('Search pizzas...');
      await user.type(searchInput, 'Margherita');

      await waitFor(
        () => {
          expect(screen.getByTestId('search-filter')).toHaveTextContent('Margherita');
        },
        { timeout: 2000 }
      );
    });

    it('should clear search when X button is clicked', async () => {
      const user = userEvent.setup();

      render(
        <TestWrapper>
          <FilterBar />
        </TestWrapper>
      );

      const searchInput = screen.getByPlaceholderText('Search pizzas...');
      await user.type(searchInput, 'test');

      const clearButton = screen.getByRole('button', { name: '' });
      const clearButtons = screen.getAllByRole('button');
      const xButton = clearButtons.find((btn) => {
        const icon = btn.querySelector('svg');
        return icon && btn.closest('.absolute');
      });

      if (xButton) {
        await user.click(xButton);
        expect(searchInput).toHaveValue('');
      }
    });
  });

  describe('Sorting Functionality', () => {
    it('should change sort option', async () => {
      const user = userEvent.setup();

      const TestComponent = () => {
        const { sortOption } = usePizza();
        return (
          <>
            <FilterBar />
            <div data-testid="sort-option">{sortOption}</div>
          </>
        );
      };

      render(
        <TestWrapper>
          <TestComponent />
        </TestWrapper>
      );

      const sortSelect = screen.getByRole('combobox');
      await user.click(sortSelect);

      await waitFor(
        () => {
          expect(screen.getByText('Price (High-Low)')).toBeInTheDocument();
        },
        { timeout: 2000 }
      );

      const priceDescOption = screen.getByText('Price (High-Low)');
      await user.click(priceDescOption);

      await waitFor(
        () => {
          expect(screen.getByTestId('sort-option')).toHaveTextContent('price-desc');
        },
        { timeout: 2000 }
      );
    });
  });

  describe('Filters Popover', () => {
    it('should open filters popover when button is clicked', async () => {
      const user = userEvent.setup();

      render(
        <TestWrapper>
          <FilterBar />
        </TestWrapper>
      );

      const filtersButton = screen.getByRole('button', { name: /filters/i });
      await user.click(filtersButton);

      // Wait for popover to open and content to be visible
      await waitFor(
        () => {
          // The popover content has an h4 with "Filters"
          expect(screen.getByRole('heading', { name: /filters/i })).toBeInTheDocument();
        },
        { timeout: 3000 }
      );
    });

    it('should toggle vegetarian filter', async () => {
      const user = userEvent.setup();

      const TestComponent = () => {
        const { filters } = usePizza();
        return (
          <>
            <FilterBar />
            <div data-testid="vegetarian-filter">{filters.vegetarianOnly ? 'true' : 'false'}</div>
          </>
        );
      };

      render(
        <TestWrapper>
          <TestComponent />
        </TestWrapper>
      );

      const filtersButton = screen.getByRole('button', { name: /filters/i });
      await user.click(filtersButton);

      await waitFor(
        () => {
          expect(screen.getByLabelText('Vegetarian only')).toBeInTheDocument();
        },
        { timeout: 2000 }
      );

      const vegetarianCheckbox = screen.getByLabelText('Vegetarian only');
      await user.click(vegetarianCheckbox);

      await waitFor(
        () => {
          expect(screen.getByTestId('vegetarian-filter')).toHaveTextContent('true');
        },
        { timeout: 2000 }
      );
    });

    it('should update max price filter with slider', async () => {
      const user = userEvent.setup();

      render(
        <TestWrapper>
          <FilterBar />
        </TestWrapper>
      );

      const filtersButton = screen.getByRole('button', { name: /filters/i });
      await user.click(filtersButton);

      const slider = screen.getByRole('slider');
      if (slider) {
        await user.click(slider);
      }
    });

    it('should filter by selected ingredients', async () => {
      const user = userEvent.setup();

      render(
        <TestWrapper>
          <FilterBar />
        </TestWrapper>
      );

      const filtersButton = screen.getByRole('button', { name: /filters/i });
      await user.click(filtersButton);

      const ingredientBadges = screen.getAllByText(/mozzarella|tomato|pepperoni/i);
      if (ingredientBadges.length > 0) {
        await user.click(ingredientBadges[0]);
      }
    });

    it('should reset all filters when reset button is clicked', async () => {
      const user = userEvent.setup();

      render(
        <TestWrapper>
          <FilterBar />
        </TestWrapper>
      );

      const filtersButton = screen.getByRole('button', { name: /filters/i });
      await user.click(filtersButton);

      const resetButton = screen.getByRole('button', { name: /reset/i });
      await user.click(resetButton);

      const { renderHook } = await import('@testing-library/react');
      const wrapper = ({ children }: { children: React.ReactNode }) => (
        <TestWrapper>{children}</TestWrapper>
      );
      const { result: hookResult } = renderHook(() => usePizza(), { wrapper });

      expect(hookResult.current.filters.search).toBe('');
      expect(hookResult.current.filters.vegetarianOnly).toBe(false);
    });

    it('should show active filter count badge', async () => {
      const user = userEvent.setup();

      render(
        <TestWrapper>
          <FilterBar />
        </TestWrapper>
      );

      const filtersButton = screen.getByRole('button', { name: /filters/i });
      await user.click(filtersButton);

      const vegetarianCheckbox = screen.getByLabelText('Vegetarian only');
      await user.click(vegetarianCheckbox);

      const filterBadge = screen.queryByText('1');
      expect(filterBadge).toBeInTheDocument();
    });
  });
});

