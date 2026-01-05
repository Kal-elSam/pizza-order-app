import { Search, SlidersHorizontal, X } from 'lucide-react';
import { usePizza } from '@/context/PizzaContext';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { SortOption } from '@/types/pizza';

const FilterBar = () => {
  const { filters, sortOption, dispatch, allIngredients, pizzas } = usePizza();
  
  const maxPizzaPrice = Math.max(...pizzas.map(p => p.price));
  
  const activeFilterCount = [
    filters.vegetarianOnly,
    filters.maxPrice !== null,
    filters.selectedIngredients.length > 0,
  ].filter(Boolean).length;

  return (
    <div className="flex flex-col sm:flex-row gap-3 p-4 bg-card rounded-xl border border-border">
      {/* Search */}
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search pizzas..."
          className="pl-10 input-field"
          value={filters.search}
          onChange={(e) =>
            dispatch({ type: 'SET_FILTERS', payload: { search: e.target.value } })
          }
        />
        {filters.search && (
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7"
            onClick={() => dispatch({ type: 'SET_FILTERS', payload: { search: '' } })}
          >
            <X className="w-4 h-4" />
          </Button>
        )}
      </div>

      {/* Sort */}
      <Select
        value={sortOption}
        onValueChange={(value: SortOption) =>
          dispatch({ type: 'SET_SORT', payload: value })
        }
      >
        <SelectTrigger className="w-full sm:w-[180px] input-field">
          <SelectValue placeholder="Sort by" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="name-asc">Name (A-Z)</SelectItem>
          <SelectItem value="name-desc">Name (Z-A)</SelectItem>
          <SelectItem value="price-asc">Price (Low-High)</SelectItem>
          <SelectItem value="price-desc">Price (High-Low)</SelectItem>
        </SelectContent>
      </Select>

      {/* Filters Popover */}
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="outline" className="gap-2 relative">
            <SlidersHorizontal className="w-4 h-4" />
            Filters
            {activeFilterCount > 0 && (
              <Badge className="absolute -top-2 -right-2 h-5 w-5 p-0 flex items-center justify-center bg-primary text-primary-foreground text-xs">
                {activeFilterCount}
              </Badge>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-80" align="end">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="font-medium">Filters</h4>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => dispatch({ type: 'RESET_FILTERS' })}
              >
                Reset
              </Button>
            </div>

            {/* Vegetarian */}
            <div className="flex items-center gap-2">
              <Checkbox
                id="vegetarian"
                checked={filters.vegetarianOnly}
                onCheckedChange={(checked) =>
                  dispatch({
                    type: 'SET_FILTERS',
                    payload: { vegetarianOnly: checked as boolean },
                  })
                }
              />
              <Label htmlFor="vegetarian">Vegetarian only</Label>
            </div>

            {/* Max Price */}
            <div className="space-y-2">
              <Label>
                Max Price: ${filters.maxPrice ?? maxPizzaPrice}
              </Label>
              <Slider
                value={[filters.maxPrice ?? maxPizzaPrice]}
                min={0}
                max={maxPizzaPrice}
                step={1}
                onValueChange={([value]) =>
                  dispatch({
                    type: 'SET_FILTERS',
                    payload: { maxPrice: value === maxPizzaPrice ? null : value },
                  })
                }
              />
            </div>

            {/* Ingredients */}
            <div className="space-y-2">
              <Label>Ingredients</Label>
              <div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto">
                {allIngredients.map((ingredient) => (
                  <Badge
                    key={ingredient}
                    variant={
                      filters.selectedIngredients.includes(ingredient)
                        ? 'default'
                        : 'outline'
                    }
                    className="cursor-pointer capitalize"
                    onClick={() => {
                      const newIngredients = filters.selectedIngredients.includes(
                        ingredient
                      )
                        ? filters.selectedIngredients.filter((i) => i !== ingredient)
                        : [...filters.selectedIngredients, ingredient];
                      dispatch({
                        type: 'SET_FILTERS',
                        payload: { selectedIngredients: newIngredients },
                      });
                    }}
                  >
                    {ingredient}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
};

export default FilterBar;
