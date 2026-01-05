import { Trash2, Plus, Minus, ShoppingBag, Sparkles } from 'lucide-react';
import { usePizza } from '@/context/PizzaContext';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { toast } from 'sonner';

const OrderSummary = () => {
  const {
    orderItems,
    orderSubtotal,
    orderTotalDiscount,
    orderFinalTotal,
    dispatch,
  } = usePizza();

  const handleConfirmOrder = () => {
    if (orderItems.length === 0) {
      toast.error('Your cart is empty!');
      return;
    }
    
    dispatch({ type: 'CONFIRM_ORDER' });
    toast.success('Order confirmed! 🍕', {
      description: `Total: $${orderFinalTotal.toFixed(2)}`,
    });
  };

  if (orderItems.length === 0) {
    return (
      <div className="order-summary p-6 text-center">
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-muted flex items-center justify-center">
          <ShoppingBag className="w-8 h-8 text-muted-foreground" />
        </div>
        <h3 className="font-serif text-lg font-semibold mb-2">Your cart is empty</h3>
        <p className="text-sm text-muted-foreground">
          Add some delicious pizzas to get started!
        </p>
      </div>
    );
  }

  return (
    <div className="order-summary overflow-hidden">
      <div className="p-4 border-b border-border bg-muted/50">
        <h3 className="font-serif text-lg font-semibold flex items-center gap-2">
          <ShoppingBag className="w-5 h-5 text-primary" />
          Your Order ({orderItems.reduce((sum, item) => sum + item.quantity, 0)} items)
        </h3>
      </div>

      <ScrollArea className="max-h-[400px]">
        <div className="p-4 space-y-4">
          {orderItems.map((item) => (
            <div
              key={item.pizza.id}
              className="flex items-start gap-3 p-3 rounded-lg bg-muted/30 animate-fade-in"
            >
              {/* Pizza info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <h4 className="font-medium truncate">{item.pizza.name}</h4>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6 text-muted-foreground hover:text-destructive shrink-0"
                    onClick={() =>
                      dispatch({ type: 'REMOVE_FROM_ORDER', payload: item.pizza.id })
                    }
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>

                <p className="text-sm text-muted-foreground">
                  ${item.pizza.price} each
                </p>

                {/* Quantity controls */}
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex items-center gap-1 bg-background rounded-md border border-border">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7"
                      onClick={() =>
                        dispatch({
                          type: 'UPDATE_ORDER_QUANTITY',
                          payload: { pizzaId: item.pizza.id, quantity: item.quantity - 1 },
                        })
                      }
                    >
                      <Minus className="w-3 h-3" />
                    </Button>
                    <span className="w-6 text-center text-sm font-medium">
                      {item.quantity}
                    </span>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7"
                      onClick={() =>
                        dispatch({
                          type: 'UPDATE_ORDER_QUANTITY',
                          payload: { pizzaId: item.pizza.id, quantity: item.quantity + 1 },
                        })
                      }
                    >
                      <Plus className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              </div>

              {/* Price */}
              <div className="text-right shrink-0">
                {item.discount > 0 ? (
                  <>
                    <p className="text-sm text-muted-foreground line-through">
                      ${item.lineTotal.toFixed(2)}
                    </p>
                    <p className="font-semibold text-success">
                      ${item.discountedTotal.toFixed(2)}
                    </p>
                    <span className="discount-badge text-[10px] mt-1 inline-flex items-center gap-1">
                      <Sparkles className="w-3 h-3" />
                      -10%
                    </span>
                  </>
                ) : (
                  <p className="font-semibold">${item.lineTotal.toFixed(2)}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>

      <Separator />

      {/* Totals */}
      <div className="p-4 space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Subtotal</span>
          <span>${orderSubtotal.toFixed(2)}</span>
        </div>
        
        {orderTotalDiscount > 0 && (
          <div className="flex justify-between text-sm text-success">
            <span className="flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              Discount
            </span>
            <span>-${orderTotalDiscount.toFixed(2)}</span>
          </div>
        )}
        
        <Separator className="my-2" />
        
        <div className="flex justify-between font-semibold text-lg">
          <span>Total</span>
          <span className="text-primary">${orderFinalTotal.toFixed(2)}</span>
        </div>

        <p className="text-xs text-muted-foreground text-center mt-2">
          💡 Order 3+ of the same pizza for 10% off!
        </p>

        <Button
          className="w-full mt-4 btn-primary"
          size="lg"
          onClick={handleConfirmOrder}
        >
          Confirm Order
        </Button>

        <Button
          variant="outline"
          className="w-full"
          onClick={() => dispatch({ type: 'CLEAR_ORDER' })}
        >
          Clear Cart
        </Button>
      </div>
    </div>
  );
};

export default OrderSummary;
