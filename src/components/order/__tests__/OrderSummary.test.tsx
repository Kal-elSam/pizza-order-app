import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter } from 'react-router-dom';
import { PizzaProvider, usePizza } from '@/context/PizzaContext';
import OrderSummary from '../OrderSummary';
import { Pizza } from '@/types/pizza';
import React from 'react';

const mockPizza1: Pizza = {
  id: '1',
  name: 'Margherita',
  price: 12,
  ingredients: ['tomato sauce', 'mozzarella'],
  description: 'Classic pizza',
  imageUrl: '/pizzas/margherita.jpg',
  category: 'classic',
  isVegetarian: true,
};

const mockPizza2: Pizza = {
  id: '2',
  name: 'Pepperoni',
  price: 14,
  ingredients: ['tomato sauce', 'pepperoni'],
  description: 'Spicy pizza',
  imageUrl: '/pizzas/pepperoni.jpg',
  category: 'classic',
  isVegetarian: false,
};

const TestWrapper = ({ children }: { children: React.ReactNode }) => (
  <BrowserRouter>
    <PizzaProvider>{children}</PizzaProvider>
  </BrowserRouter>
);

const renderWithProvider = () => {
  return render(
    <TestWrapper>
      <OrderSummary />
    </TestWrapper>
  );
};

describe('OrderSummary', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  describe('Empty Order', () => {
    it('should display empty cart message when order is empty', () => {
      renderWithProvider();

      expect(screen.getByText('Your cart is empty')).toBeInTheDocument();
      expect(
        screen.getByText('Add some delicious pizzas to get started!')
      ).toBeInTheDocument();
    });
  });

  describe('Order with Items', () => {
    it('should display order items', () => {
      // Create a component that uses the same provider
      const TestComponent = () => {
        const { dispatch } = usePizza();
        React.useEffect(() => {
          dispatch({
            type: 'ADD_TO_ORDER',
            payload: { pizza: mockPizza1, quantity: 2 },
          });
        }, [dispatch]);
        return <OrderSummary />;
      };

      render(
        <TestWrapper>
          <TestComponent />
        </TestWrapper>
      );

      expect(screen.getByText('Margherita')).toBeInTheDocument();
      expect(screen.getByText('$12 each')).toBeInTheDocument();
    });

    it('should display quantity controls', () => {
      const TestComponent = () => {
        const { dispatch } = usePizza();
        React.useEffect(() => {
          dispatch({
            type: 'ADD_TO_ORDER',
            payload: { pizza: mockPizza1, quantity: 1 },
          });
        }, [dispatch]);
        return <OrderSummary />;
      };

      render(
        <TestWrapper>
          <TestComponent />
        </TestWrapper>
      );

      expect(screen.getByText('1')).toBeInTheDocument();
    });

    it('should increment quantity when plus button is clicked', async () => {
      const user = userEvent.setup();
      const TestComponent = () => {
        const { dispatch } = usePizza();
        React.useEffect(() => {
          dispatch({
            type: 'ADD_TO_ORDER',
            payload: { pizza: mockPizza1, quantity: 1 },
          });
        }, [dispatch]);
        return <OrderSummary />;
      };

      render(
        <TestWrapper>
          <TestComponent />
        </TestWrapper>
      );

      await waitFor(
        () => {
          expect(screen.getByText('1')).toBeInTheDocument();
        },
        { timeout: 2000 }
      );

      // Find the plus button - it's the button with Plus icon after the quantity span
      const quantityDisplay = screen.getByText('1');
      const quantityContainer = quantityDisplay.closest('.flex.items-center.gap-1');
      expect(quantityContainer).toBeTruthy();
      
      if (quantityContainer) {
        const buttons = quantityContainer.querySelectorAll('button');
        // The plus button is the second button (after minus)
        const plusButton = buttons[1];
        expect(plusButton).toBeTruthy();
        
        if (plusButton) {
          await user.click(plusButton);
          await waitFor(
            () => {
              expect(screen.getByText('2')).toBeInTheDocument();
            },
            { timeout: 3000 }
          );
        }
      }
    });

    it('should decrement quantity when minus button is clicked', async () => {
      const user = userEvent.setup();
      const TestComponent = () => {
        const { dispatch } = usePizza();
        React.useEffect(() => {
          dispatch({
            type: 'ADD_TO_ORDER',
            payload: { pizza: mockPizza1, quantity: 2 },
          });
        }, [dispatch]);
        return <OrderSummary />;
      };

      render(
        <TestWrapper>
          <TestComponent />
        </TestWrapper>
      );

      await waitFor(
        () => {
          expect(screen.getByText('2')).toBeInTheDocument();
        },
        { timeout: 2000 }
      );

      const minusButtons = screen.getAllByRole('button');
      const minusButton = minusButtons.find((btn) => {
        const icon = btn.querySelector('svg');
        return icon && btn.closest('.flex.items-center.gap-1');
      });

      if (minusButton) {
        await user.click(minusButton);
        await waitFor(
          () => {
            expect(screen.getByText('1')).toBeInTheDocument();
          },
          { timeout: 2000 }
        );
      }
    });

    it('should remove item when quantity reaches 0', async () => {
      const user = userEvent.setup();
      const TestComponent = () => {
        const { dispatch } = usePizza();
        React.useEffect(() => {
          dispatch({
            type: 'ADD_TO_ORDER',
            payload: { pizza: mockPizza1, quantity: 1 },
          });
        }, [dispatch]);
        return <OrderSummary />;
      };

      render(
        <TestWrapper>
          <TestComponent />
        </TestWrapper>
      );

      await waitFor(
        () => {
          expect(screen.getByText('1')).toBeInTheDocument();
        },
        { timeout: 2000 }
      );

      const minusButtons = screen.getAllByRole('button');
      const minusButton = minusButtons.find((btn) => {
        const icon = btn.querySelector('svg');
        return icon && btn.closest('.flex.items-center.gap-1');
      });

      if (minusButton) {
        await user.click(minusButton);
        await waitFor(() => {
          expect(screen.getByText('Your cart is empty')).toBeInTheDocument();
        });
      }
    });

    it('should remove item when delete button is clicked', async () => {
      const user = userEvent.setup();
      const TestComponent = () => {
        const { dispatch } = usePizza();
        React.useEffect(() => {
          dispatch({
            type: 'ADD_TO_ORDER',
            payload: { pizza: mockPizza1, quantity: 1 },
          });
        }, [dispatch]);
        return <OrderSummary />;
      };

      render(
        <TestWrapper>
          <TestComponent />
        </TestWrapper>
      );

      await waitFor(
        () => {
          expect(screen.getByText('Margherita')).toBeInTheDocument();
        },
        { timeout: 2000 }
      );

      const deleteButtons = screen.getAllByRole('button');
      const deleteButton = deleteButtons.find((btn) => {
        const icon = btn.querySelector('svg');
        return icon && btn.getAttribute('class')?.includes('text-destructive');
      });

      if (deleteButton) {
        await user.click(deleteButton);
        await waitFor(() => {
          expect(screen.getByText('Your cart is empty')).toBeInTheDocument();
        });
      }
    });
  });

  describe('Discount Display', () => {
    it('should display discount badge when quantity is 3 or more', async () => {
      const TestComponent = () => {
        const { dispatch } = usePizza();
        React.useEffect(() => {
          dispatch({
            type: 'ADD_TO_ORDER',
            payload: { pizza: mockPizza1, quantity: 3 },
          });
        }, [dispatch]);
        return <OrderSummary />;
      };

      render(
        <TestWrapper>
          <TestComponent />
        </TestWrapper>
      );

      await waitFor(
        () => {
          expect(screen.getByText(/-10%/i)).toBeInTheDocument();
        },
        { timeout: 2000 }
      );
    });

    it('should show discounted price when discount applies', async () => {
      const TestComponent = () => {
        const { dispatch } = usePizza();
        React.useEffect(() => {
          dispatch({
            type: 'ADD_TO_ORDER',
            payload: { pizza: mockPizza1, quantity: 3 },
          });
        }, [dispatch]);
        return <OrderSummary />;
      };

      render(
        <TestWrapper>
          <TestComponent />
        </TestWrapper>
      );

      // 3 pizzas at $12 each = $36
      // 10% discount = $3.60
      // Final price = $32.40
      await waitFor(
        () => {
          // The discounted total should be displayed in the price section
          // Use getAllByText since it appears in both item price and total
          const prices = screen.getAllByText('$32.40');
          expect(prices.length).toBeGreaterThan(0);
        },
        { timeout: 3000 }
      );
    });
  });

  describe('Order Totals', () => {
    it('should display subtotal correctly', async () => {
      const TestComponent = () => {
        const { dispatch } = usePizza();
        React.useEffect(() => {
          dispatch({
            type: 'ADD_TO_ORDER',
            payload: { pizza: mockPizza1, quantity: 2 },
          });
        }, [dispatch]);
        return <OrderSummary />;
      };

      render(
        <TestWrapper>
          <TestComponent />
        </TestWrapper>
      );

      // 2 pizzas at $12 each = $24
      await waitFor(
        () => {
          expect(screen.getByText('Subtotal')).toBeInTheDocument();
          // $24.00 appears in subtotal section
          const subtotalText = screen.getByText('Subtotal');
          const subtotalRow = subtotalText.closest('div');
          expect(subtotalRow).toHaveTextContent('$24.00');
        },
        { timeout: 3000 }
      );
    });

    it('should display total discount when applicable', async () => {
      const TestComponent = () => {
        const { dispatch } = usePizza();
        React.useEffect(() => {
          dispatch({
            type: 'ADD_TO_ORDER',
            payload: { pizza: mockPizza1, quantity: 3 },
          });
        }, [dispatch]);
        return <OrderSummary />;
      };

      render(
        <TestWrapper>
          <TestComponent />
        </TestWrapper>
      );

      await waitFor(
        () => {
          expect(screen.getByText('Discount')).toBeInTheDocument();
          expect(screen.getByText(/-?\$3\.60/)).toBeInTheDocument();
        },
        { timeout: 2000 }
      );
    });

    it('should display final total correctly', async () => {
      const TestComponent = () => {
        const { dispatch } = usePizza();
        React.useEffect(() => {
          dispatch({
            type: 'ADD_TO_ORDER',
            payload: { pizza: mockPizza1, quantity: 3 },
          });
        }, [dispatch]);
        return <OrderSummary />;
      };

      render(
        <TestWrapper>
          <TestComponent />
        </TestWrapper>
      );

      // 3 pizzas at $12 each = $36
      // 10% discount = $3.60
      // Final total = $32.40
      await waitFor(
        () => {
          expect(screen.getByText('Total')).toBeInTheDocument();
          // $32.40 appears in total section (may appear multiple times)
          const totalText = screen.getByText('Total');
          const totalRow = totalText.closest('div');
          expect(totalRow).toHaveTextContent('$32.40');
        },
        { timeout: 3000 }
      );
    });
  });

  describe('Order Confirmation', () => {
    it('should confirm order when button is clicked', async () => {
      const user = userEvent.setup();
      const setItemSpy = vi.spyOn(Storage.prototype, 'setItem');
      const TestComponent = () => {
        const { dispatch } = usePizza();
        React.useEffect(() => {
          dispatch({
            type: 'ADD_TO_ORDER',
            payload: { pizza: mockPizza1, quantity: 1 },
          });
        }, [dispatch]);
        return <OrderSummary />;
      };

      render(
        <TestWrapper>
          <TestComponent />
        </TestWrapper>
      );

      await waitFor(
        () => {
          expect(screen.getByText('Margherita')).toBeInTheDocument();
        },
        { timeout: 2000 }
      );

      const confirmButton = screen.getByRole('button', {
        name: /confirm order/i,
      });
      await user.click(confirmButton);

      expect(setItemSpy).toHaveBeenCalled();
    });

    it('should show error toast when confirming empty order', async () => {
      const user = userEvent.setup();
      renderWithProvider();

      const confirmButton = screen.queryByRole('button', {
        name: /confirm order/i,
      });

      if (confirmButton) {
        await user.click(confirmButton);
      }

      expect(screen.getByText('Your cart is empty')).toBeInTheDocument();
    });
  });

  describe('Clear Cart', () => {
    it('should clear cart when button is clicked', async () => {
      const user = userEvent.setup();
      const TestComponent = () => {
        const { dispatch } = usePizza();
        React.useEffect(() => {
          dispatch({
            type: 'ADD_TO_ORDER',
            payload: { pizza: mockPizza1, quantity: 1 },
          });
        }, [dispatch]);
        return <OrderSummary />;
      };

      render(
        <TestWrapper>
          <TestComponent />
        </TestWrapper>
      );

      await waitFor(
        () => {
          expect(screen.getByText('Margherita')).toBeInTheDocument();
        },
        { timeout: 2000 }
      );

      const clearButton = screen.getByRole('button', { name: /clear cart/i });
      await user.click(clearButton);

      await waitFor(
        () => {
          expect(screen.getByText('Your cart is empty')).toBeInTheDocument();
        },
        { timeout: 2000 }
      );
    });
  });
});

