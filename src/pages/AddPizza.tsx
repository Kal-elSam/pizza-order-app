import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Plus, X, Pizza, ArrowLeft } from 'lucide-react';
import { usePizza } from '@/context/PizzaContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { toast } from 'sonner';
import { Link } from 'react-router-dom';

const pizzaSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(50, 'Name too long'),
  price: z.number().min(1, 'Price must be at least $1').max(100, 'Price too high'),
  description: z.string().min(10, 'Description must be at least 10 characters').max(200, 'Description too long'),
  category: z.enum(['classic', 'specialty', 'vegetarian'], {
    required_error: 'Please select a category',
  }),
  isVegetarian: z.boolean(),
});

type PizzaFormData = z.infer<typeof pizzaSchema>;

const AddPizza = () => {
  const navigate = useNavigate();
  const { dispatch } = usePizza();
  const [ingredients, setIngredients] = useState<string[]>([]);
  const [newIngredient, setNewIngredient] = useState('');
  const [ingredientError, setIngredientError] = useState('');

  const form = useForm<PizzaFormData>({
    resolver: zodResolver(pizzaSchema),
    mode: 'onBlur',
    defaultValues: {
      name: '',
      price: 0,
      description: '',
      category: undefined,
      isVegetarian: false,
    },
  });

  const addIngredient = () => {
    const trimmed = newIngredient.trim().toLowerCase();
    if (!trimmed) {
      setIngredientError('Ingredient cannot be empty');
      return;
    }
    if (ingredients.includes(trimmed)) {
      setIngredientError('Ingredient already added');
      return;
    }
    setIngredients([...ingredients, trimmed]);
    setNewIngredient('');
    setIngredientError('');
  };

  const removeIngredient = (ingredient: string) => {
    setIngredients(ingredients.filter((i) => i !== ingredient));
  };

  const onSubmit = (data: PizzaFormData) => {
    if (ingredients.length === 0) {
      setIngredientError('Add at least one ingredient');
      return;
    }

    const newPizza = {
      id: `pizza-${Date.now()}`,
      name: data.name,
      price: data.price,
      description: data.description,
      category: data.category,
      isVegetarian: data.isVegetarian,
      ingredients,
      imageUrl: '/pizzas/custom.jpg',
    };

    dispatch({ type: 'ADD_PIZZA', payload: newPizza });
    toast.success('Pizza added to menu!', {
      description: `${data.name} is now available for ordering.`,
    });
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        {/* Back button */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Menu
        </Link>

        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
            <Pizza className="w-8 h-8 text-primary" />
          </div>
          <h1 className="font-serif text-3xl font-bold text-foreground mb-2">
            Add New Pizza
          </h1>
          <p className="text-muted-foreground">
            Create a new pizza to add to the menu
          </p>
        </div>

        {/* Form */}
        <div className="bg-card rounded-xl border border-border p-6 shadow-sm">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              {/* Name */}
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Pizza Name *</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="e.g., Margherita Supreme"
                        className="input-field"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Price */}
              <FormField
                control={form.control}
                name="price"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Price ($) *</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        min={1}
                        step={0.5}
                        placeholder="12.00"
                        className="input-field"
                        {...field}
                        onChange={(e) => field.onChange(parseFloat(e.target.value) || 0)}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Description */}
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Description *</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Describe your pizza..."
                        className="input-field min-h-[100px]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Category */}
              <FormField
                control={form.control}
                name="category"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Category *</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger className="input-field">
                          <SelectValue placeholder="Select a category" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="classic">Classic</SelectItem>
                        <SelectItem value="specialty">Specialty</SelectItem>
                        <SelectItem value="vegetarian">Vegetarian</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Vegetarian */}
              <FormField
                control={form.control}
                name="isVegetarian"
                render={({ field }) => (
                  <FormItem className="flex items-center gap-3 space-y-0">
                    <FormControl>
                      <Checkbox
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                    <FormLabel className="cursor-pointer">
                      This pizza is vegetarian
                    </FormLabel>
                  </FormItem>
                )}
              />

              {/* Ingredients */}
              <div className="space-y-3">
                <Label>Ingredients *</Label>
                <div className="flex gap-2">
                  <Input
                    placeholder="Add an ingredient..."
                    className="input-field"
                    value={newIngredient}
                    onChange={(e) => {
                      setNewIngredient(e.target.value);
                      setIngredientError('');
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addIngredient();
                      }
                    }}
                  />
                  <Button type="button" variant="outline" onClick={addIngredient}>
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
                {ingredientError && (
                  <p className="text-sm text-destructive">{ingredientError}</p>
                )}
                <div className="flex flex-wrap gap-2 min-h-[40px]">
                  {ingredients.map((ingredient) => (
                    <Badge
                      key={ingredient}
                      variant="secondary"
                      className="gap-1 capitalize pr-1"
                    >
                      {ingredient}
                      <button
                        type="button"
                        onClick={() => removeIngredient(ingredient)}
                        className="ml-1 hover:text-destructive"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </Badge>
                  ))}
                  {ingredients.length === 0 && (
                    <span className="text-sm text-muted-foreground">
                      No ingredients added yet
                    </span>
                  )}
                </div>
              </div>

              {/* Submit */}
              <div className="flex gap-3 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  className="flex-1"
                  onClick={() => navigate('/')}
                >
                  Cancel
                </Button>
                <Button type="submit" className="flex-1 btn-primary">
                  Add Pizza
                </Button>
              </div>
            </form>
          </Form>
        </div>
      </div>
    </div>
  );
};

export default AddPizza;
