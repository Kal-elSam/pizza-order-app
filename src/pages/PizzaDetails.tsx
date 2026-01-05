import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Plus, Minus, Leaf, ShoppingCart } from 'lucide-react';
import { usePizza } from '@/context/PizzaContext';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

const PizzaDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { pizzas, dispatch } = usePizza();
  const [quantity, setQuantity] = useState(1);
  const [imageError, setImageError] = useState(false);

  const pizza = pizzas.find((p) => p.id === id);

  if (!pizza) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-serif text-2xl font-bold mb-4">Pizza not found</h1>
          <Button onClick={() => navigate('/')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Menu
          </Button>
        </div>
      </div>
    );
  }

  const handleAddToOrder = () => {
    dispatch({ type: 'ADD_TO_ORDER', payload: { pizza, quantity } });
    toast.success(`Added ${quantity}x ${pizza.name} to your order!`);
    setQuantity(1);
  };

  const lineTotal = pizza.price * quantity;
  const hasDiscount = quantity >= 3;
  const discount = hasDiscount ? lineTotal * 0.1 : 0;
  const finalPrice = lineTotal - discount;

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Back button */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Menu
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image */}
          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden border border-border bg-gradient-to-br from-primary/10 to-accent/10">
              {!imageError ? (
                <img
                  src={pizza.imageUrl}
                  alt={pizza.name}
                  className="w-full h-full object-cover"
                  onError={() => setImageError(true)}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <span className="text-9xl">🍕</span>
                </div>
              )}
            </div>

            {/* Badges */}
            <div className="absolute top-4 left-4 flex flex-col gap-2">
              {pizza.isVegetarian && (
                <Badge className="badge-vegetarian gap-1">
                  <Leaf className="w-3 h-3" />
                  Vegetarian
                </Badge>
              )}
              <Badge className="badge-category capitalize">{pizza.category}</Badge>
            </div>
          </div>

          {/* Details */}
          <div className="space-y-6">
            <div>
              <h1 className="font-serif text-4xl font-bold text-foreground mb-2">
                {pizza.name}
              </h1>
              <p className="text-3xl font-bold text-primary">${pizza.price}</p>
            </div>

            <p className="text-muted-foreground text-lg leading-relaxed break-words">
              {pizza.description}
            </p>

            {/* Ingredients */}
            <div>
              <h3 className="font-semibold mb-3">Ingredients</h3>
              <div className="flex flex-wrap gap-2">
                {pizza.ingredients.map((ingredient) => (
                  <Badge key={ingredient} variant="outline" className="capitalize">
                    {ingredient}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Discount info */}
            <div className="p-4 rounded-xl bg-muted border border-border">
              <p className="text-sm">
                💡 <strong>Tip:</strong> Order 3 or more of this pizza and get 10% off!
              </p>
            </div>

            {/* Quantity and Add to Order */}
            <div className="space-y-4 pt-4 border-t border-border">
              <div className="flex items-center gap-4">
                <span className="font-medium">Quantity:</span>
                <div className="flex items-center gap-2 bg-muted rounded-lg p-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-10 w-10"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  >
                    <Minus className="w-4 h-4" />
                  </Button>
                  <span className="w-12 text-center text-xl font-semibold">
                    {quantity}
                  </span>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-10 w-10"
                    onClick={() => setQuantity(quantity + 1)}
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Price breakdown */}
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Line total:</span>
                  <span className={hasDiscount ? 'line-through text-muted-foreground' : ''}>
                    ${lineTotal.toFixed(2)}
                  </span>
                </div>
                {hasDiscount && (
                  <>
                    <div className="flex justify-between text-success">
                      <span>Discount (10%):</span>
                      <span>-${discount.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between font-bold text-lg">
                      <span>Final price:</span>
                      <span className="text-primary">${finalPrice.toFixed(2)}</span>
                    </div>
                  </>
                )}
              </div>

              <Button
                size="lg"
                className="w-full btn-primary gap-2"
                onClick={handleAddToOrder}
              >
                <ShoppingCart className="w-5 h-5" />
                Add to Order
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PizzaDetails;
