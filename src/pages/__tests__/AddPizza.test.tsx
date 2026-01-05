import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter } from 'react-router-dom';
import { PizzaProvider, usePizza } from '@/context/PizzaContext';
import AddPizza from '../AddPizza';
import * as router from 'react-router-dom';

const mockNavigate = vi.fn();

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

const TestWrapper = ({ children }: { children: React.ReactNode }) => (
  <BrowserRouter>
    <PizzaProvider>{children}</PizzaProvider>
  </BrowserRouter>
);

describe('AddPizza', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  describe('Form Rendering', () => {
    it('should render all form fields', () => {
      render(
        <TestWrapper>
          <AddPizza />
        </TestWrapper>
      );

      expect(screen.getByLabelText(/pizza name/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/price/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/description/i)).toBeInTheDocument();
      expect(screen.getAllByText(/category/i)[0]).toBeInTheDocument();
      expect(screen.getByLabelText(/vegetarian/i)).toBeInTheDocument();
      expect(screen.getAllByText(/ingredients/i)[0]).toBeInTheDocument();
    });

    it('should render submit and cancel buttons', () => {
      render(
        <TestWrapper>
          <AddPizza />
        </TestWrapper>
      );

      expect(screen.getByRole('button', { name: /add pizza/i })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /cancel/i })).toBeInTheDocument();
    });
  });

  describe('Form Validation', () => {
    it('should show error for name less than 2 characters', async () => {
      const user = userEvent.setup();

      render(
        <TestWrapper>
          <AddPizza />
        </TestWrapper>
      );

      const nameInput = screen.getByLabelText(/pizza name/i);
      await user.clear(nameInput);
      await user.type(nameInput, 'A');
      await user.tab(); // Blur to trigger validation

      await waitFor(
        () => {
          expect(
            screen.getByText(/name must be at least 2 characters/i)
          ).toBeInTheDocument();
        },
        { timeout: 3000 }
      );
    });

    it('should show error for price less than 1', async () => {
      const user = userEvent.setup();

      render(
        <TestWrapper>
          <AddPizza />
        </TestWrapper>
      );

      const priceInput = screen.getByLabelText(/price/i);
      await user.clear(priceInput);
      await user.type(priceInput, '0');
      await user.tab(); // Blur to trigger validation

      await waitFor(
        () => {
          expect(
            screen.getByText(/price must be at least \$1/i)
          ).toBeInTheDocument();
        },
        { timeout: 3000 }
      );
    });

    it('should show error for description less than 10 characters', async () => {
      const user = userEvent.setup();

      render(
        <TestWrapper>
          <AddPizza />
        </TestWrapper>
      );

      const descriptionInput = screen.getByLabelText(/description/i);
      await user.type(descriptionInput, 'Short');
      await user.tab(); // Blur to trigger validation

      await waitFor(
        () => {
          expect(
            screen.getByText(/description must be at least 10 characters/i)
          ).toBeInTheDocument();
        },
        { timeout: 3000 }
      );
    });

    it('should show error when submitting without category', async () => {
      const user = userEvent.setup();

      render(
        <TestWrapper>
          <AddPizza />
        </TestWrapper>
      );

      const nameInput = screen.getByLabelText(/pizza name/i);
      const priceInput = screen.getByLabelText(/price/i);
      const descriptionInput = screen.getByLabelText(/description/i);

      await user.type(nameInput, 'Test Pizza');
      await user.type(priceInput, '15');
      await user.type(descriptionInput, 'This is a test description');

      const submitButton = screen.getByRole('button', { name: /add pizza/i });
      await user.click(submitButton);

      await waitFor(
        () => {
          expect(
            screen.getByText(/please select a category/i)
          ).toBeInTheDocument();
        },
        { timeout: 2000 }
      );
    });

    it('should show error when submitting without ingredients', async () => {
      const user = userEvent.setup();

      render(
        <TestWrapper>
          <AddPizza />
        </TestWrapper>
      );

      const nameInput = screen.getByLabelText(/pizza name/i);
      const priceInput = screen.getByLabelText(/price/i);
      const descriptionInput = screen.getByLabelText(/description/i);

      await user.type(nameInput, 'Test Pizza');
      await user.type(priceInput, '15');
      await user.type(descriptionInput, 'This is a test description');

      const categorySelect = screen.getByRole('combobox');
      await user.click(categorySelect);
      // Wait for the select options to appear
      await waitFor(
        () => {
          expect(screen.getByRole('option', { name: 'Classic' })).toBeInTheDocument();
        },
        { timeout: 2000 }
      );
      const classicOption = screen.getByRole('option', { name: 'Classic' });
      await user.click(classicOption);

      const submitButton = screen.getByRole('button', { name: /add pizza/i });
      await user.click(submitButton);

      await waitFor(
        () => {
          expect(
            screen.getByText(/add at least one ingredient/i)
          ).toBeInTheDocument();
        },
        { timeout: 3000 }
      );
    });
  });

  describe('Ingredient Management', () => {
    it('should add ingredient when clicking add button', async () => {
      const user = userEvent.setup();

      render(
        <TestWrapper>
          <AddPizza />
        </TestWrapper>
      );

      const ingredientInput = screen.getByPlaceholderText(/add an ingredient/i);
      const addButton = screen.getByRole('button', { name: '' });
      const addButtons = screen.getAllByRole('button');
      const plusButton = addButtons.find((btn) => {
        const icon = btn.querySelector('svg');
        return icon && btn.getAttribute('type') === 'button';
      });

      await user.type(ingredientInput, 'cheese');
      if (plusButton) {
        await user.click(plusButton);
      }

      expect(screen.getByText('cheese')).toBeInTheDocument();
    });

    it('should add ingredient when pressing Enter', async () => {
      const user = userEvent.setup();

      render(
        <TestWrapper>
          <AddPizza />
        </TestWrapper>
      );

      const ingredientInput = screen.getByPlaceholderText(/add an ingredient/i);
      await user.type(ingredientInput, 'tomato{Enter}');

      expect(screen.getByText('tomato')).toBeInTheDocument();
    });

    it('should show error for empty ingredient', async () => {
      const user = userEvent.setup();

      render(
        <TestWrapper>
          <AddPizza />
        </TestWrapper>
      );

      const addButtons = screen.getAllByRole('button');
      const plusButton = addButtons.find((btn) => {
        const icon = btn.querySelector('svg');
        return icon && btn.getAttribute('type') === 'button';
      });

      if (plusButton) {
        await user.click(plusButton);
      }

      await waitFor(
        () => {
          expect(
            screen.getByText(/ingredient cannot be empty/i)
          ).toBeInTheDocument();
        },
        { timeout: 2000 }
      );
    });

    it('should show error for duplicate ingredient', async () => {
      const user = userEvent.setup();

      render(
        <TestWrapper>
          <AddPizza />
        </TestWrapper>
      );

      const ingredientInput = screen.getByPlaceholderText(/add an ingredient/i);
      const addButtons = screen.getAllByRole('button');
      const plusButton = addButtons.find((btn) => {
        const icon = btn.querySelector('svg');
        return icon && btn.getAttribute('type') === 'button';
      });

      await user.type(ingredientInput, 'cheese');
      if (plusButton) {
        await user.click(plusButton);
      }

      await user.type(ingredientInput, 'cheese');
      if (plusButton) {
        await user.click(plusButton);
      }

      await waitFor(
        () => {
          expect(
            screen.getByText(/ingredient already added/i)
          ).toBeInTheDocument();
        },
        { timeout: 2000 }
      );
    });

    it('should remove ingredient when X is clicked', async () => {
      const user = userEvent.setup();

      render(
        <TestWrapper>
          <AddPizza />
        </TestWrapper>
      );

      const ingredientInput = screen.getByPlaceholderText(/add an ingredient/i);
      const addButtons = screen.getAllByRole('button');
      const plusButton = addButtons.find((btn) => {
        const icon = btn.querySelector('svg');
        return icon && btn.getAttribute('type') === 'button';
      });

      await user.type(ingredientInput, 'cheese');
      if (plusButton) {
        await user.click(plusButton);
      }

      expect(screen.getByText('cheese')).toBeInTheDocument();

      const removeButtons = screen.getAllByRole('button');
      const xButton = removeButtons.find((btn) => {
        const icon = btn.querySelector('svg');
        return (
          icon &&
          btn.closest('.badge') &&
          btn.getAttribute('type') === 'button'
        );
      });

      if (xButton) {
        await user.click(xButton);
        expect(screen.queryByText('cheese')).not.toBeInTheDocument();
      }
    });
  });

  describe('Form Submission', () => {
    it('should successfully submit form with valid data', async () => {
      const user = userEvent.setup();

      const TestComponent = () => {
        const { pizzas } = usePizza();
        return (
          <>
            <AddPizza />
            <div data-testid="pizza-count">{pizzas.length}</div>
          </>
        );
      };

      render(
        <TestWrapper>
          <TestComponent />
        </TestWrapper>
      );

      const initialCount = parseInt(
        screen.getByTestId('pizza-count').textContent || '0'
      );

      const nameInput = screen.getByLabelText(/pizza name/i);
      const priceInput = screen.getByLabelText(/price/i);
      const descriptionInput = screen.getByLabelText(/description/i);

      await user.type(nameInput, 'New Test Pizza');
      await user.type(priceInput, '18');
      await user.type(descriptionInput, 'This is a new test pizza description');

      const categorySelect = screen.getByRole('combobox');
      await user.click(categorySelect);
      // Wait for the select options to appear
      await waitFor(
        () => {
          expect(screen.getByRole('option', { name: 'Specialty' })).toBeInTheDocument();
        },
        { timeout: 2000 }
      );
      const specialtyOption = screen.getByRole('option', { name: 'Specialty' });
      await user.click(specialtyOption);

      const ingredientInput = screen.getByPlaceholderText(/add an ingredient/i);
      const addButtons = screen.getAllByRole('button');
      const plusButton = addButtons.find((btn) => {
        const icon = btn.querySelector('svg');
        return icon && btn.getAttribute('type') === 'button';
      });

      await user.type(ingredientInput, 'cheese');
      if (plusButton) {
        await user.click(plusButton);
      }

      await waitFor(
        () => {
          expect(screen.getByText('cheese')).toBeInTheDocument();
        },
        { timeout: 2000 }
      );

      const submitButton = screen.getByRole('button', { name: /add pizza/i });
      await user.click(submitButton);

      // Wait for the pizza to be added and navigation to occur
      await waitFor(
        () => {
          const newCount = parseInt(
            screen.getByTestId('pizza-count').textContent || '0'
          );
          expect(newCount).toBe(initialCount + 1);
        },
        { timeout: 3000 }
      );

      // Navigation happens after the pizza is added
      await waitFor(
        () => {
          expect(mockNavigate).toHaveBeenCalledWith('/');
        },
        { timeout: 3000 }
      );
    });

    it('should navigate to home on cancel', async () => {
      const user = userEvent.setup();

      render(
        <TestWrapper>
          <AddPizza />
        </TestWrapper>
      );

      const cancelButton = screen.getByRole('button', { name: /cancel/i });
      await user.click(cancelButton);

      expect(mockNavigate).toHaveBeenCalledWith('/');
    });
  });
});

