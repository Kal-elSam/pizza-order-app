import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { PizzaProvider, usePizza } from '@/context/PizzaContext';
import PizzaDetails from '../PizzaDetails';
import { Pizza } from '@/types/pizza';
import React from 'react';

const mockPizza: Pizza = {
  id: '1',
  name: 'Margherita',
  price: 12,
  ingredients: ['tomato sauce', 'mozzarella', 'fresh basil'],
  description: 'Classic Neapolitan pizza with San Marzano tomatoes',
  imageUrl: '/pizzas/margherita.jpg',
  category: 'classic',
  isVegetarian: true,
};

const TestWrapper = ({
  children,
  initialEntries = ['/pizza/1'],
}: {
  children: React.ReactNode;
  initialEntries?: string[];
}) => (
  <MemoryRouter initialEntries={initialEntries}>
    <PizzaProvider>{children}</PizzaProvider>
  </MemoryRouter>
);

describe('PizzaDetails', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  describe('Rendering', () => {
    it('should render pizza name', async () => {
      const TestComponent = () => {
        const { dispatch } = usePizza();
        React.useEffect(() => {
          dispatch({
            type: 'SET_PIZZAS',
            payload: [mockPizza],
          });
        }, [dispatch]);
        return (
          <Routes>
            <Route path="/pizza/:id" element={<PizzaDetails />} />
          </Routes>
        );
      };

      render(
        <TestWrapper initialEntries={['/pizza/1']}>
          <TestComponent />
        </TestWrapper>
      );

      await waitFor(
        () => {
          expect(screen.getByText('Margherita')).toBeInTheDocument();
        },
        { timeout: 2000 }
      );
    });

    it('should render pizza price', async () => {
      const TestComponent = () => {
        const { dispatch } = usePizza();
        React.useEffect(() => {
          dispatch({
            type: 'SET_PIZZAS',
            payload: [mockPizza],
          });
        }, [dispatch]);
        return (
          <Routes>
            <Route path="/pizza/:id" element={<PizzaDetails />} />
          </Routes>
        );
      };

      render(
        <TestWrapper initialEntries={['/pizza/1']}>
          <TestComponent />
        </TestWrapper>
      );

      await waitFor(
        () => {
          expect(screen.getByText('$12')).toBeInTheDocument();
        },
        { timeout: 2000 }
      );
    });

    it('should render pizza description', async () => {
      const TestComponent = () => {
        const { dispatch } = usePizza();
        React.useEffect(() => {
          dispatch({
            type: 'SET_PIZZAS',
            payload: [mockPizza],
          });
        }, [dispatch]);
        return (
          <Routes>
            <Route path="/pizza/:id" element={<PizzaDetails />} />
          </Routes>
        );
      };

      render(
        <TestWrapper initialEntries={['/pizza/1']}>
          <TestComponent />
        </TestWrapper>
      );

      await waitFor(
        () => {
          expect(
            screen.getByText(/classic neapolitan pizza/i)
          ).toBeInTheDocument();
        },
        { timeout: 2000 }
      );
        });

    it('should render all ingredients', async () => {
      const TestComponent = () => {
        const { dispatch } = usePizza();
        React.useEffect(() => {
          dispatch({
            type: 'SET_PIZZAS',
            payload: [mockPizza],
          });
        }, [dispatch]);
        return (
          <Routes>
            <Route path="/pizza/:id" element={<PizzaDetails />} />
          </Routes>
        );
      };

      render(
        <TestWrapper initialEntries={['/pizza/1']}>
          <TestComponent />
        </TestWrapper>
      );

      await waitFor(
        () => {
          expect(screen.getByText('tomato sauce')).toBeInTheDocument();
          expect(screen.getByText('mozzarella')).toBeInTheDocument();
          expect(screen.getByText('fresh basil')).toBeInTheDocument();
        },
        { timeout: 2000 }
      );
    });

    it('should render vegetarian badge for vegetarian pizzas', async () => {
      const TestComponent = () => {
        const { dispatch } = usePizza();
        React.useEffect(() => {
          dispatch({
            type: 'SET_PIZZAS',
            payload: [mockPizza],
          });
        }, [dispatch]);
        return (
          <Routes>
            <Route path="/pizza/:id" element={<PizzaDetails />} />
          </Routes>
        );
      };

      render(
        <TestWrapper initialEntries={['/pizza/1']}>
          <TestComponent />
        </TestWrapper>
      );

      await waitFor(
        () => {
          expect(screen.getByText('Vegetarian')).toBeInTheDocument();
        },
        { timeout: 2000 }
      );
    });
  });

  describe('Pizza Not Found', () => {
    it('should display error message when pizza is not found', () => {
      const TestComponent = () => {
        const { dispatch } = usePizza();
        React.useEffect(() => {
          dispatch({
            type: 'SET_PIZZAS',
            payload: [],
          });
        }, [dispatch]);
        return (
          <Routes>
            <Route path="/pizza/:id" element={<PizzaDetails />} />
          </Routes>
        );
      };

      render(
        <TestWrapper initialEntries={['/pizza/999']}>
          <TestComponent />
        </TestWrapper>
      );

      expect(screen.getByText('Pizza not found')).toBeInTheDocument();
    });
  });

  describe('Quantity Controls', () => {
    it('should increment quantity', async () => {
      const user = userEvent.setup();
      const TestComponent = () => {
        const { dispatch } = usePizza();
        React.useEffect(() => {
          dispatch({
            type: 'SET_PIZZAS',
            payload: [mockPizza],
          });
        }, [dispatch]);
        return (
          <Routes>
            <Route path="/pizza/:id" element={<PizzaDetails />} />
          </Routes>
        );
      };

      render(
        <TestWrapper initialEntries={['/pizza/1']}>
          <TestComponent />
        </TestWrapper>
      );

      await waitFor(
        () => {
          expect(screen.getByText('Margherita')).toBeInTheDocument();
        },
        { timeout: 2000 }
      );

      // Find the quantity display first
      const quantityDisplay = screen.getByText('1');
      const quantityContainer = quantityDisplay.closest('.flex.items-center.gap-2');
      expect(quantityContainer).toBeTruthy();
      
      if (quantityContainer) {
        // The plus button is the last button in the container
        const buttons = quantityContainer.querySelectorAll('button');
        const plusButton = buttons[buttons.length - 1];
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

    it('should decrement quantity', async () => {
      const user = userEvent.setup();
      const TestComponent = () => {
        const { dispatch } = usePizza();
        React.useEffect(() => {
          dispatch({
            type: 'SET_PIZZAS',
            payload: [mockPizza],
          });
        }, [dispatch]);
        return (
          <Routes>
            <Route path="/pizza/:id" element={<PizzaDetails />} />
          </Routes>
        );
      };

      render(
        <TestWrapper initialEntries={['/pizza/1']}>
          <TestComponent />
        </TestWrapper>
      );

      await waitFor(
        () => {
          expect(screen.getByText('Margherita')).toBeInTheDocument();
        },
        { timeout: 2000 }
      );

      // Find the quantity display first
      const quantityDisplay = screen.getByText('1');
      const quantityContainer = quantityDisplay.closest('.flex.items-center.gap-2');
      expect(quantityContainer).toBeTruthy();
      
      if (quantityContainer) {
        const buttons = quantityContainer.querySelectorAll('button');
        const plusButton = buttons[buttons.length - 1]; // Last button is plus
        const minusButton = buttons[0]; // First button is minus
        
        expect(plusButton).toBeTruthy();
        expect(minusButton).toBeTruthy();
        
        if (plusButton && minusButton) {
          // Increment twice to get to 3
          await user.click(plusButton);
          await user.click(plusButton);
          
          // Then decrement once to get to 2
          await user.click(minusButton);
          await waitFor(
            () => {
              expect(screen.getByText('2')).toBeInTheDocument();
            },
            { timeout: 3000 }
          );
        }
      }
    });
  });

  describe('Discount Calculation', () => {
    it('should show discount when quantity is 3 or more', async () => {
      const user = userEvent.setup();
      const TestComponent = () => {
        const { dispatch } = usePizza();
        React.useEffect(() => {
          dispatch({
            type: 'SET_PIZZAS',
            payload: [mockPizza],
          });
        }, [dispatch]);
        return (
          <Routes>
            <Route path="/pizza/:id" element={<PizzaDetails />} />
          </Routes>
        );
      };

      render(
        <TestWrapper initialEntries={['/pizza/1']}>
          <TestComponent />
        </TestWrapper>
      );

      await waitFor(
        () => {
          expect(screen.getByText('Margherita')).toBeInTheDocument();
        },
        { timeout: 2000 }
      );

      // Find the quantity display first
      const quantityDisplay = screen.getByText('1');
      const quantityContainer = quantityDisplay.closest('.flex.items-center.gap-2');
      expect(quantityContainer).toBeTruthy();
      
      if (quantityContainer) {
        const buttons = quantityContainer.querySelectorAll('button');
        const plusButton = buttons[buttons.length - 1]; // Last button is plus
        
        expect(plusButton).toBeTruthy();
        
        if (plusButton) {
          // Increment twice to get to 3 (which triggers discount)
          await user.click(plusButton);
          await user.click(plusButton);
          await waitFor(
            () => {
              // Check for discount text or discount badge
              expect(screen.getByText(/discount/i)).toBeInTheDocument();
            },
            { timeout: 3000 }
          );
        }
      }
    });
  });

  describe('Add to Order', () => {
    it('should add pizza to order when button is clicked', async () => {
      const user = userEvent.setup();
      
      const TestComponent = () => {
        const { dispatch, orderItems } = usePizza();
        React.useEffect(() => {
          dispatch({
            type: 'SET_PIZZAS',
            payload: [mockPizza],
          });
        }, [dispatch]);
        return (
          <>
            <Routes>
              <Route path="/pizza/:id" element={<PizzaDetails />} />
            </Routes>
            <div data-testid="order-count">{orderItems.length}</div>
          </>
        );
      };

      render(
        <TestWrapper initialEntries={['/pizza/1']}>
          <TestComponent />
        </TestWrapper>
      );

      await waitFor(
        () => {
          expect(screen.getByText('Margherita')).toBeInTheDocument();
        },
        { timeout: 2000 }
      );

      const addButton = screen.getByRole('button', { name: /add to order/i });
      await user.click(addButton);

      await waitFor(
        () => {
          expect(screen.getByTestId('order-count')).toHaveTextContent('1');
        },
        { timeout: 2000 }
      );
    });
  });
});

