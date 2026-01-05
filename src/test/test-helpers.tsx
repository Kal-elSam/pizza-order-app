import React from 'react';
import { render, RenderOptions } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { PizzaProvider, usePizza } from '@/context/PizzaContext';

export const TestWrapper = ({ children }: { children: React.ReactNode }) => (
  <BrowserRouter>
    <PizzaProvider>{children}</PizzaProvider>
  </BrowserRouter>
);

// Helper to render component with shared provider state
export const renderWithProvider = (
  component: React.ReactElement,
  options?: Omit<RenderOptions, 'wrapper'>
) => {
  return render(component, {
    wrapper: TestWrapper,
    ...options,
  });
};

