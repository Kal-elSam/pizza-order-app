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

  const [imageError, setImageError] = useState(false);

  return (
    <div className="pizza-card group overflow-hidden animate-fade-in flex flex-col h-full">
      {/* Image */}
      <div className="pizza-card-image relative flex items-center justify-center overflow-hidden">
        {!imageError ? (
          <img
            src={pizza.imageUrl}
            alt={pizza.name}
            className="w-full h-full object-cover"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
            <span className="font-serif text-4xl text-primary/30">🍕</span>
          </div>
        )}
        
        {/* Overlay gradient for better badge visibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-transparent pointer-events-none" />
        
        {/* Badges with better visibility */}
        <div className="absolute top-3 left-3 flex flex-col gap-2 z-10">
          {pizza.isVegetarian && (
            <Badge 
              variant="outline" 
              className="badge-vegetarian gap-1 bg-background/95 backdrop-blur-sm shadow-md border-2"
            >
              <Leaf className="w-3 h-3" />
              Vegetarian
            </Badge>
          )}
          <Badge 
            variant="outline" 
            className="badge-category capitalize bg-background/95 backdrop-blur-sm shadow-md border-2"
          >
            {pizza.category}
          </Badge>
        </div>

        {/* Details link */}
        <Link
          to={`/pizza/${pizza.id}`}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-background/95 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-background shadow-md z-10"
        >
          <Info className="w-4 h-4 text-foreground" />
        </Link>

        {/* Discount hint */}
        {quantity >= 3 && (
          <div className="absolute bottom-3 right-3 discount-badge animate-fade-in shadow-lg z-10">
            10% OFF
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1 min-h-0">
        {/* Header with name and price */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <Link to={`/pizza/${pizza.id}`} className="flex-1 min-w-0">
            <h3 className="font-serif text-xl font-semibold text-foreground hover:text-primary transition-colors line-clamp-1">
              {pizza.name}
            </h3>
          </Link>
          <span className="text-2xl font-bold text-primary shrink-0">${pizza.price}</span>
        </div>

        {/* Description */}
        <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed mb-3">
          {pizza.description}
        </p>

        {/* Ingredients */}
        <div className="mb-4">
          <p className="text-xs text-muted-foreground line-clamp-2 leading-snug">
            {pizza.ingredients.join(', ')}
          </p>
        </div>

        {/* Quantity and Add - Always at bottom */}
        <div className="flex items-center gap-3 mt-auto pt-3 border-t border-border">
          <div className="flex items-center gap-1 bg-muted rounded-lg p-1 border border-border">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 hover:bg-background"
              onClick={decrementQuantity}
              aria-label="Decrease quantity"
            >
              <Minus className="w-4 h-4" />
            </Button>
            <span className="w-10 text-center text-sm font-semibold">{quantity}</span>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 hover:bg-background"
              onClick={incrementQuantity}
              aria-label="Increase quantity"
            >
              <Plus className="w-4 h-4" />
            </Button>
          </div>

          <Button
            className={cn(
              'flex-1 btn-primary h-10 text-sm font-semibold',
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
