import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Minus, Leaf, Info } from 'lucide-react';
import { Pizza } from '@/types/pizza';
import { usePizza } from '@/context/PizzaContext';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface PizzaCardProps {
  pizza: Pizza;
}

const PizzaCard = ({ pizza }: PizzaCardProps) => {
  const [quantity, setQuantity] = useState(1);
  const { dispatch } = usePizza();

  const handleAddToOrder = () => {
    dispatch({ type: 'ADD_TO_ORDER', payload: { pizza, quantity } });
    setQuantity(1);
  };

  const incrementQuantity = () => setQuantity(q => q + 1);
  const decrementQuantity = () => setQuantity(q => Math.max(1, q - 1));

  return (
    <div className="pizza-card group overflow-hidden animate-fade-in">
      {/* Image placeholder with gradient */}
      <div className="pizza-card-image relative flex items-center justify-center">
        <span className="font-serif text-4xl text-primary/30">🍕</span>
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {pizza.isVegetarian && (
            <Badge variant="outline" className="badge-vegetarian gap-1">
              <Leaf className="w-3 h-3" />
              Vegetarian
            </Badge>
          )}
          <Badge variant="outline" className="badge-category capitalize">
            {pizza.category}
          </Badge>
        </div>

        {/* Details link */}
        <Link
          to={`/pizza/${pizza.id}`}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-card/90 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-card"
        >
          <Info className="w-4 h-4 text-foreground" />
        </Link>

        {/* Discount hint */}
        {quantity >= 3 && (
          <div className="absolute bottom-3 right-3 discount-badge animate-fade-in">
            10% OFF
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <Link to={`/pizza/${pizza.id}`}>
            <h3 className="font-serif text-lg font-semibold text-foreground hover:text-primary transition-colors">
              {pizza.name}
            </h3>
          </Link>
          <span className="text-xl font-bold text-primary">${pizza.price}</span>
        </div>

        {/* Ingredients */}
        <p className="text-sm text-muted-foreground line-clamp-2">
          {pizza.ingredients.join(', ')}
        </p>

        {/* Quantity and Add */}
        <div className="flex items-center gap-3 pt-2">
          <div className="flex items-center gap-2 bg-muted rounded-lg p-1">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 hover:bg-background"
              onClick={decrementQuantity}
            >
              <Minus className="w-4 h-4" />
            </Button>
            <span className="w-8 text-center font-medium">{quantity}</span>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 hover:bg-background"
              onClick={incrementQuantity}
            >
              <Plus className="w-4 h-4" />
            </Button>
          </div>

          <Button
            className={cn(
              'flex-1 btn-primary',
              quantity >= 3 && 'bg-success hover:bg-success/90'
            )}
            onClick={handleAddToOrder}
          >
            Add to Order
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PizzaCard;
