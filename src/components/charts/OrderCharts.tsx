import { usePizza } from '@/context/PizzaContext';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const COLORS = [
  'hsl(16, 65%, 45%)',
  'hsl(82, 25%, 35%)',
  'hsl(38, 70%, 55%)',
  'hsl(0, 55%, 40%)',
  'hsl(200, 50%, 45%)',
  'hsl(280, 50%, 50%)',
];

const OrderCharts = () => {
  const { orderItems, pizzas } = usePizza();

  // Pie chart data - current order distribution
  const pieData = orderItems.map((item) => ({
    name: item.pizza.name,
    value: item.quantity,
    total: item.discountedTotal,
  }));

  // Bar chart data - pizza prices
  const barData = pizzas.slice(0, 6).map((pizza) => ({
    name: pizza.name.length > 10 ? pizza.name.slice(0, 10) + '...' : pizza.name,
    price: pizza.price,
    fullName: pizza.name,
  }));

  interface TooltipProps {
    active?: boolean;
    payload?: Array<{
      value: number;
      payload: {
        name: string;
        fullName?: string;
        price?: number;
      };
    }>;
  }

  const CustomTooltip = ({ active, payload }: TooltipProps) => {
    if (active && payload && payload.length) {
      const data = payload[0];
      return (
        <div className="bg-card border border-border rounded-lg p-2 shadow-lg">
          <p className="font-medium text-sm">
            {data.payload.fullName || data.payload.name}
          </p>
          <p className="text-primary text-sm font-semibold">
            ${data.value.toFixed(2)}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      {/* Order Distribution Pie Chart */}
      <Card className="border-border">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-medium">Order Distribution</CardTitle>
        </CardHeader>
        <CardContent>
          {orderItems.length > 0 ? (
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={80}
                  paddingAngle={2}
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}`}
                  labelLine={false}
                >
                  {pieData.map((_, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      return (
                        <div className="bg-card border border-border rounded-lg p-2 shadow-lg">
                          <p className="font-medium text-sm">{payload[0].payload.name}</p>
                          <p className="text-muted-foreground text-sm">
                            Qty: {payload[0].value}
                          </p>
                          <p className="text-primary text-sm font-semibold">
                            ${payload[0].payload.total.toFixed(2)}
                          </p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[200px] flex items-center justify-center text-muted-foreground text-sm">
              Add items to see distribution
            </div>
          )}
        </CardContent>
      </Card>

      {/* Pizza Prices Bar Chart */}
      <Card className="border-border">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-medium">Menu Prices</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={barData} layout="vertical" margin={{ left: 0, right: 20 }}>
              <XAxis type="number" tickFormatter={(v) => `$${v}`} />
              <YAxis
                type="category"
                dataKey="name"
                width={80}
                tick={{ fontSize: 12 }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar
                dataKey="price"
                fill="hsl(16, 65%, 45%)"
                radius={[0, 4, 4, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
};

export default OrderCharts;
