import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { PizzaProvider } from "@/context/PizzaContext";
import Header from "@/components/layout/Header";
import Dashboard from "./pages/Dashboard";
import PizzaDetails from "./pages/PizzaDetails";
import AddPizza from "./pages/AddPizza";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <PizzaProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Header />
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/pizza/:id" element={<PizzaDetails />} />
            <Route path="/add-pizza" element={<AddPizza />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </PizzaProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
