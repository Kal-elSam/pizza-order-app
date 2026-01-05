import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { Pizza, OrderItem, Order, SortOption, FilterOptions } from '@/types/pizza';
import pizzasData from '@/data/pizzas.json';

interface PizzaState {
  pizzas: Pizza[];
  orderItems: OrderItem[];
  orders: Order[];
  sortOption: SortOption;
  filters: FilterOptions;
}

type PizzaAction =
  | { type: 'SET_PIZZAS'; payload: Pizza[] }
  | { type: 'ADD_PIZZA'; payload: Pizza }
  | { type: 'ADD_TO_ORDER'; payload: { pizza: Pizza; quantity: number } }
  | { type: 'UPDATE_ORDER_QUANTITY'; payload: { pizzaId: string; quantity: number } }
  | { type: 'REMOVE_FROM_ORDER'; payload: string }
  | { type: 'CLEAR_ORDER' }
  | { type: 'CONFIRM_ORDER' }
  | { type: 'SET_SORT'; payload: SortOption }
  | { type: 'SET_FILTERS'; payload: Partial<FilterOptions> }
  | { type: 'RESET_FILTERS' };

const DISCOUNT_THRESHOLD = 3;
const DISCOUNT_PERCENTAGE = 0.10;

// Calculate line item with discount
const calculateOrderItem = (pizza: Pizza, quantity: number): OrderItem => {
  const lineTotal = pizza.price * quantity;
  const discount = quantity >= DISCOUNT_THRESHOLD ? lineTotal * DISCOUNT_PERCENTAGE : 0;
  const discountedTotal = lineTotal - discount;
  
  return {
    pizza,
    quantity,
    lineTotal,
    discount,
    discountedTotal,
  };
};

const initialFilters: FilterOptions = {
  search: '',
  maxPrice: null,
  vegetarianOnly: false,
  selectedIngredients: [],
};

const initialState: PizzaState = {
  pizzas: pizzasData as Pizza[],
  orderItems: [],
  orders: JSON.parse(localStorage.getItem('pizza-orders') || '[]'),
  sortOption: 'name-asc',
  filters: initialFilters,
};

const pizzaReducer = (state: PizzaState, action: PizzaAction): PizzaState => {
  switch (action.type) {
    case 'SET_PIZZAS':
      return { ...state, pizzas: action.payload };

    case 'ADD_PIZZA':
      return { ...state, pizzas: [...state.pizzas, action.payload] };

    case 'ADD_TO_ORDER': {
      const { pizza, quantity } = action.payload;
      const existingIndex = state.orderItems.findIndex(item => item.pizza.id === pizza.id);
      
      if (existingIndex >= 0) {
        const updatedItems = [...state.orderItems];
        const newQuantity = updatedItems[existingIndex].quantity + quantity;
        updatedItems[existingIndex] = calculateOrderItem(pizza, newQuantity);
        return { ...state, orderItems: updatedItems };
      }
      
      return {
        ...state,
        orderItems: [...state.orderItems, calculateOrderItem(pizza, quantity)],
      };
    }

    case 'UPDATE_ORDER_QUANTITY': {
      const { pizzaId, quantity } = action.payload;
      if (quantity <= 0) {
        return {
          ...state,
          orderItems: state.orderItems.filter(item => item.pizza.id !== pizzaId),
        };
      }
      
      return {
        ...state,
        orderItems: state.orderItems.map(item =>
          item.pizza.id === pizzaId
            ? calculateOrderItem(item.pizza, quantity)
            : item
        ),
      };
    }

    case 'REMOVE_FROM_ORDER':
      return {
        ...state,
        orderItems: state.orderItems.filter(item => item.pizza.id !== action.payload),
      };

    case 'CLEAR_ORDER':
      return { ...state, orderItems: [] };

    case 'CONFIRM_ORDER': {
      if (state.orderItems.length === 0) return state;
      
      const subtotal = state.orderItems.reduce((sum, item) => sum + item.lineTotal, 0);
      const totalDiscount = state.orderItems.reduce((sum, item) => sum + item.discount, 0);
      const finalTotal = subtotal - totalDiscount;
      
      const newOrder: Order = {
        id: `order-${Date.now()}`,
        items: [...state.orderItems],
        subtotal,
        totalDiscount,
        finalTotal,
        timestamp: new Date(),
      };
      
      const updatedOrders = [...state.orders, newOrder];
      localStorage.setItem('pizza-orders', JSON.stringify(updatedOrders));
      
      return {
        ...state,
        orders: updatedOrders,
        orderItems: [],
      };
    }

    case 'SET_SORT':
      return { ...state, sortOption: action.payload };

    case 'SET_FILTERS':
      return {
        ...state,
        filters: { ...state.filters, ...action.payload },
      };

    case 'RESET_FILTERS':
      return { ...state, filters: initialFilters };

    default:
      return state;
  }
};

interface PizzaContextType extends PizzaState {
  dispatch: React.Dispatch<PizzaAction>;
  filteredPizzas: Pizza[];
  orderSubtotal: number;
  orderTotalDiscount: number;
  orderFinalTotal: number;
  allIngredients: string[];
}

const PizzaContext = createContext<PizzaContextType | undefined>(undefined);

export const PizzaProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(pizzaReducer, initialState);

  // Get all unique ingredients
  const allIngredients = React.useMemo(() => {
    const ingredients = new Set<string>();
    state.pizzas.forEach(pizza => {
      pizza.ingredients.forEach(ing => ingredients.add(ing));
    });
    return Array.from(ingredients).sort();
  }, [state.pizzas]);

  // Apply filters and sorting
  const filteredPizzas = React.useMemo(() => {
    let result = [...state.pizzas];
    
    // Search filter
    if (state.filters.search) {
      const searchLower = state.filters.search.toLowerCase();
      result = result.filter(pizza =>
        pizza.name.toLowerCase().includes(searchLower) ||
        pizza.ingredients.some(ing => ing.toLowerCase().includes(searchLower))
      );
    }
    
    // Max price filter
    if (state.filters.maxPrice !== null) {
      result = result.filter(pizza => pizza.price <= state.filters.maxPrice!);
    }
    
    // Vegetarian filter
    if (state.filters.vegetarianOnly) {
      result = result.filter(pizza => pizza.isVegetarian);
    }
    
    // Ingredients filter
    if (state.filters.selectedIngredients.length > 0) {
      result = result.filter(pizza =>
        state.filters.selectedIngredients.some(ing =>
          pizza.ingredients.includes(ing)
        )
      );
    }
    
    // Sorting
    result.sort((a, b) => {
      switch (state.sortOption) {
        case 'name-asc':
          return a.name.localeCompare(b.name);
        case 'name-desc':
          return b.name.localeCompare(a.name);
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        default:
          return 0;
      }
    });
    
    return result;
  }, [state.pizzas, state.filters, state.sortOption]);

  // Calculate order totals
  const orderSubtotal = state.orderItems.reduce((sum, item) => sum + item.lineTotal, 0);
  const orderTotalDiscount = state.orderItems.reduce((sum, item) => sum + item.discount, 0);
  const orderFinalTotal = orderSubtotal - orderTotalDiscount;

  return (
    <PizzaContext.Provider
      value={{
        ...state,
        dispatch,
        filteredPizzas,
        orderSubtotal,
        orderTotalDiscount,
        orderFinalTotal,
        allIngredients,
      }}
    >
      {children}
    </PizzaContext.Provider>
  );
};

export const usePizza = (): PizzaContextType => {
  const context = useContext(PizzaContext);
  if (context === undefined) {
    throw new Error('usePizza must be used within a PizzaProvider');
  }
  return context;
};
