import { usePizza } from '@/context/PizzaContext';
import PizzaCard from '@/components/pizza/PizzaCard';
import FilterBar from '@/components/pizza/FilterBar';
import OrderSummary from '@/components/order/OrderSummary';
import OrderCharts from '@/components/charts/OrderCharts';
import { Pizza } from 'lucide-react';

const Dashboard = () => {
  const { filteredPizzas, pizzas } = usePizza();

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="gradient-hero py-12 md:py-16">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            <Pizza className="w-4 h-4" />
            Fresh from the oven
          </div>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
            Bella Pizza Menu
          </h1>
          <p className="text-muted-foreground max-w-md mx-auto">
            Handcrafted with love, served with passion. Order 3+ of the same pizza and get 10% off!
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Menu */}
          <div className="lg:col-span-2 space-y-6">
            <FilterBar />

            {/* Results count */}
            <p className="text-sm text-muted-foreground">
              Showing {filteredPizzas.length} of {pizzas.length} pizzas
            </p>

            {/* Pizza Grid */}
            {filteredPizzas.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {filteredPizzas.map((pizza) => (
                  <PizzaCard key={pizza.id} pizza={pizza} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12 bg-card rounded-xl border border-border">
                <Pizza className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="font-serif text-lg font-semibold mb-2">No pizzas found</h3>
                <p className="text-muted-foreground text-sm">
                  Try adjusting your filters or search terms
                </p>
              </div>
            )}

            {/* Charts */}
            <div className="mt-8">
              <h2 className="font-serif text-2xl font-semibold mb-4">Analytics</h2>
              <OrderCharts />
            </div>
          </div>

          {/* Right: Order Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-20">
              <OrderSummary />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
