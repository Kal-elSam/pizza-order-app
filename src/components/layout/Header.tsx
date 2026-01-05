import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Pizza, PlusCircle } from 'lucide-react';
import { usePizza } from '@/context/PizzaContext';
import { cn } from '@/lib/utils';

const Header = () => {
  const location = useLocation();
  const { orderItems } = usePizza();
  
  const totalItems = orderItems.reduce((sum, item) => sum + item.quantity, 0);

  const navLinks = [
    { path: '/', label: 'Menu', icon: Pizza },
    { path: '/add-pizza', label: 'Add Pizza', icon: PlusCircle },
  ];

  return (
    <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center transition-transform group-hover:scale-110">
              <Pizza className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="font-serif text-xl font-semibold text-foreground hidden sm:block">
              Bella Pizza
            </span>
          </Link>

          {/* Navigation */}
          <nav className="flex items-center gap-1 sm:gap-2">
            {navLinks.map(({ path, label, icon: Icon }) => (
              <Link
                key={path}
                to={path}
                className={cn(
                  'flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all',
                  location.pathname === path
                    ? 'bg-primary/10 text-primary'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                )}
              >
                <Icon className="w-4 h-4" />
                <span className="hidden sm:inline">{label}</span>
              </Link>
            ))}

            {/* Cart indicator */}
            <div className="relative ml-2 flex items-center gap-2 px-3 py-2 rounded-lg bg-muted">
              <ShoppingCart className="w-5 h-5 text-foreground" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-primary-foreground text-xs font-bold rounded-full flex items-center justify-center animate-fade-in">
                  {totalItems}
                </span>
              )}
              <span className="text-sm font-medium hidden md:inline">Cart</span>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
