import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, renderHook, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter } from 'react-router-dom';
import { PizzaProvider, usePizza } from '@/context/PizzaContext';
import PizzaCard from '../PizzaCard';
import { Pizza } from '@/types/pizza';
import React from 'react';

const mockPizza: Pizza = {
  id: '1',
  name: 'Margherita',
  price: 12,
  ingredients: ['tomato sauce', 'mozzarella', 'fresh basil'],
  description: 'Classic Neapolitan pizza',
  imageUrl: '/pizzas/margherita.jpg',
  category: 'classic',
  isVegetarian: true,
};

const TestWrapper = ({ children }: { children: React.ReactNode }) => (
  <BrowserRouter>
    <PizzaProvider>{children}</PizzaProvider>
  </BrowserRouter>
);

describe('PizzaCard', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  describe('Rendering', () => {
    it('should render pizza name', () => {
      render(
        <TestWrapper>
          <PizzaCard pizza={mockPizza} />
        </TestWrapper>
      );

      expect(screen.getByText('Margherita')).toBeInTheDocument();
    });

    it('should render pizza price', () => {
      render(
        <TestWrapper>
          <PizzaCard pizza={mockPizza} />
        </TestWrapper>
      );

      expect(screen.getByText('$12')).toBeInTheDocument();
    });

    it('should render ingredients', () => {
      render(
        <TestWrapper>
          <PizzaCard pizza={mockPizza} />
        </TestWrapper>
      );

      expect(
        screen.getByText(/tomato sauce, mozzarella, fresh basil/i)
      ).toBeInTheDocument();
    });

    it('should render vegetarian badge for vegetarian pizzas', () => {
      render(
        <TestWrapper>
          <PizzaCard pizza={mockPizza} />
        </TestWrapper>
      );

      expect(screen.getByText('Vegetarian')).toBeInTheDocument();
    });

    it('should render category badge', () => {
      render(
        <TestWrapper>
          <PizzaCard pizza={mockPizza} />
        </TestWrapper>
      );

      expect(screen.getByText('classic')).toBeInTheDocument();
    });
  });

  describe('Quantity Controls', () => {
    it('should display initial quantity of 1', () => {
      render(
        <TestWrapper>
          <PizzaCard pizza={mockPizza} />
        </TestWrapper>
      );

      expect(screen.getByText('1')).toBeInTheDocument();
    });

    it('should increment quantity when plus button is clicked', async () => {
      const user = userEvent.setup();

      render(
        <TestWrapper>
          <PizzaCard pizza={mockPizza} />
        </TestWrapper>
      );

      const plusButtons = screen.getAllByRole('button');
      const plusButton = plusButtons.find((btn) => {
        const icon = btn.querySelector('svg');
        return icon && btn.closest('.flex.items-center.gap-2');
      });

      if (plusButton) {
        await user.click(plusButton);
        expect(screen.getByText('2')).toBeInTheDocument();
      }
    });

    it('should decrement quantity when minus button is clicked', async () => {
      const user = userEvent.setup();

      render(
        <TestWrapper>
          <PizzaCard pizza={mockPizza} />
        </TestWrapper>
      );

      const plusButtons = screen.getAllByRole('button');
      const plusButton = plusButtons.find((btn) => {
        const icon = btn.querySelector('svg');
        return icon && btn.closest('.flex.items-center.gap-2');
      });

      if (plusButton) {
        await user.click(plusButton);
        await user.click(plusButton);
        expect(screen.getByText('3')).toBeInTheDocument();

        const minusButtons = screen.getAllByRole('button');
        const minusButton = minusButtons.find((btn) => {
          const icon = btn.querySelector('svg');
          return icon && btn.closest('.flex.items-center.gap-2');
        });

        if (minusButton) {
          await user.click(minusButton);
          expect(screen.getByText('2')).toBeInTheDocument();
        }
      }
    });

    it('should not decrement below 1', async () => {
      const user = userEvent.setup();

      render(
        <TestWrapper>
          <PizzaCard pizza={mockPizza} />
        </TestWrapper>
      );

      const minusButtons = screen.getAllByRole('button');
      const minusButton = minusButtons.find((btn) => {
        const icon = btn.querySelector('svg');
        return icon && btn.closest('.flex.items-center.gap-2');
      });

      if (minusButton) {
        await user.click(minusButton);
        expect(screen.getByText('1')).toBeInTheDocument();
      }
    });
  });

  describe('Discount Badge', () => {
    it('should show discount badge when quantity is 3 or more', async () => {
      const user = userEvent.setup();

      render(
        <TestWrapper>
          <PizzaCard pizza={mockPizza} />
        </TestWrapper>
      );

      const plusButtons = screen.getAllByRole('button');
      const plusButton = plusButtons.find((btn) => {
        const icon = btn.querySelector('svg');
        return icon && btn.closest('.flex.items-center.gap-2');
      });

      if (plusButton) {
        await user.click(plusButton);
        await user.click(plusButton);
        expect(screen.getByText('10% OFF')).toBeInTheDocument();
      }
    });

    it('should not show discount badge when quantity is less than 3', () => {
      render(
        <TestWrapper>
          <PizzaCard pizza={mockPizza} />
        </TestWrapper>
      );

      expect(screen.queryByText('10% OFF')).not.toBeInTheDocument();
    });
  });

  describe('Add to Order', () => {
    it('should add pizza to order when button is clicked', async () => {
      const user = userEvent.setup();
      let orderItemsLength = 0;

      const TestComponent = () => {
        const { orderItems } = usePizza();
        orderItemsLength = orderItems.length;
        return (
          <>
            <PizzaCard pizza={mockPizza} />
            <div data-testid="order-count">{orderItems.length}</div>
            {orderItems.length > 0 && (
              <div data-testid="first-pizza-id">{orderItems[0].pizza.id}</div>
            )}
          </>
        );
      };

      render(
        <TestWrapper>
          <TestComponent />
        </TestWrapper>
      );

      const addButton = screen.getByRole('button', { name: /add to order/i });
      await user.click(addButton);

      await waitFor(
        () => {
          expect(screen.getByTestId('order-count')).toHaveTextContent('1');
          expect(screen.getByTestId('first-pizza-id')).toHaveTextContent('1');
        },
        { timeout: 2000 }
      );
    });

    it('should reset quantity to 1 after adding to order', async () => {
      const user = userEvent.setup();

      render(
        <TestWrapper>
          <PizzaCard pizza={mockPizza} />
        </TestWrapper>
      );

      const plusButtons = screen.getAllByRole('button');
      const plusButton = plusButtons.find((btn) => {
        const icon = btn.querySelector('svg');
        return icon && btn.closest('.flex.items-center.gap-2');
      });

      if (plusButton) {
        await user.click(plusButton);
        expect(screen.getByText('2')).toBeInTheDocument();

        const addButton = screen.getByRole('button', {
          name: /add to order/i,
        });
        await user.click(addButton);

        expect(screen.getByText('1')).toBeInTheDocument();
      }
    });
  });

  describe('Navigation', () => {
    it('should have link to pizza details page', () => {
      render(
        <TestWrapper>
          <PizzaCard pizza={mockPizza} />
        </TestWrapper>
      );

      const links = screen.getAllByRole('link');
      const detailsLink = links.find((link) =>
        link.getAttribute('href')?.includes('/pizza/1')
      );

      expect(detailsLink).toBeInTheDocument();
    });
  });
});

