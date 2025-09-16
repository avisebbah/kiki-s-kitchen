import React from "react";
import { Button, Chip, Dropdown, DropdownTrigger, DropdownMenu, DropdownItem, Spacer } from "@heroui/react";
import { Icon } from "@iconify/react";
import { SaladCard } from "./salad-card";

import { salads } from "../data/salads";
import { Salad } from "../types/salad";

type DietaryFilter = "all" | "vegetarian" | "vegan" | "gluten-free";
type CategoryFilter = "all" | string;

interface SaladMenuProps {
  onAddToCart: (salad: Salad, quantity: number) => void;
}

export const SaladMenu: React.FC<SaladMenuProps> = ({ onAddToCart }) => {
  const [activeFilter, setActiveFilter] = React.useState<DietaryFilter>("all");
  const [categoryFilter, setCategoryFilter] = React.useState<CategoryFilter>("all");
  const [sortOrder, setSortOrder] = React.useState<"default" | "price-asc" | "price-desc">("default");
  
  const categories = React.useMemo(() => {
    const uniqueCategories = [...new Set(salads.map(salad => salad.category))];
    return uniqueCategories.sort();
  }, []);
  
  const filteredSalads = React.useMemo(() => {
    let filtered = [...salads];
    
    // Apply dietary filter
    if (activeFilter !== "all") {
      filtered = filtered.filter(salad => salad.dietary.includes(activeFilter));
    }
    
    // Apply category filter
    if (categoryFilter !== "all") {
      filtered = filtered.filter(salad => salad.category === categoryFilter);
    }
    
    // Apply sorting
    if (sortOrder === "price-asc") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortOrder === "price-desc") {
      filtered.sort((a, b) => b.price - a.price);
    }
    
    return filtered;
  }, [activeFilter, categoryFilter, sortOrder]);

  return (
    <div>

      
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-slate-700 font-medium">סנן לפי:</span>
          <Chip 
            color={activeFilter === "all" ? "primary" : "default"}
            variant={activeFilter === "all" ? "solid" : "flat"}
            className="cursor-pointer"
            onClick={() => setActiveFilter("all")}
          >
            הכל
          </Chip>
          <Chip 
            color={activeFilter === "vegetarian" ? "primary" : "default"}
            variant={activeFilter === "vegetarian" ? "solid" : "flat"}
            className="cursor-pointer"
            onClick={() => setActiveFilter("vegetarian")}
          >
            צמחוני
          </Chip>
          <Chip 
            color={activeFilter === "vegan" ? "primary" : "default"}
            variant={activeFilter === "vegan" ? "solid" : "flat"}
            className="cursor-pointer"
            onClick={() => setActiveFilter("vegan")}
          >
            טבעוני
          </Chip>
          <Chip 
            color={activeFilter === "gluten-free" ? "primary" : "default"}
            variant={activeFilter === "gluten-free" ? "solid" : "flat"}
            className="cursor-pointer"
            onClick={() => setActiveFilter("gluten-free")}
          >
            ללא גלוטן
          </Chip>
        </div>
        
        <div className="flex gap-2">
          <Dropdown>
            <DropdownTrigger>
              <Button 
                variant="flat" 
                endContent={<Icon icon="lucide:layers" />}
              >
                {categoryFilter === "all" ? "קטגוריות" : `קטגוריה: ${categoryFilter}`}
              </Button>
            </DropdownTrigger>
            <DropdownMenu 
              aria-label="Category options"
              onAction={(key) => setCategoryFilter(key as string)}
            >
              <DropdownItem key="all">כל הקטגוריות</DropdownItem>
              {categories.map(category => (
                <DropdownItem key={category}>{category}</DropdownItem>
              ))}
            </DropdownMenu>
          </Dropdown>
          
          <Dropdown>
            <DropdownTrigger>
              <Button 
                variant="flat" 
                endContent={<Icon icon="lucide:chevron-down" />}
              >
                {sortOrder === "default" && "מיון"}
                {sortOrder === "price-asc" && "מחיר: מהנמוך לגבוה"}
                {sortOrder === "price-desc" && "מחיר: מהגבוה לנמוך"}
              </Button>
            </DropdownTrigger>
            <DropdownMenu 
              aria-label="Sort options"
              onAction={(key) => setSortOrder(key as any)}
            >
              <DropdownItem key="default" startContent={<Icon icon="lucide:list" />}>
                ברירת מחדל
              </DropdownItem>
              <DropdownItem key="price-asc" startContent={<Icon icon="lucide:arrow-up" />}>
                מחיר: מהנמוך לגבוה
              </DropdownItem>
              <DropdownItem key="price-desc" startContent={<Icon icon="lucide:arrow-down" />}>
                מחיר: מהגבוה לנמוך
              </DropdownItem>
            </DropdownMenu>
          </Dropdown>
        </div>
      </div>
      
      {/* Category headers */}
      {categoryFilter === "all" && (
        <div className="space-y-8">
          {categories.map(category => {
            const categorySalads = filteredSalads.filter(salad => salad.category === category);
            if (categorySalads.length === 0) return null;
            
            return (
              <div key={category} className="mb-8">
                <div className="flex items-center gap-2 mb-4 border-b border-slate-200 pb-2">
                  <h3 className="text-xl font-bold">סלטי {category}</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {categorySalads.map((salad) => (
                    <SaladCard key={salad.id} salad={salad} onAddToCart={onAddToCart} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
      
      {/* Regular display when category filter is active */}
      {categoryFilter !== "all" && (
        <>
          {filteredSalads.length === 0 ? (
            <div className="text-center py-12">
              <Icon icon="lucide:search-x" className="text-4xl text-slate-400 mx-auto mb-4" />
              <h3 className="text-xl font-medium mb-2">לא נמצאו סלטים</h3>
              <p className="text-slate-600">נסה לשנות את הסינון שלך</p>
              <Spacer y={4} />
              <Button color="primary" onClick={() => {setActiveFilter("all"); setCategoryFilter("all");}}>
                הצג את כל הסלטים
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredSalads.map((salad) => (
                <SaladCard key={salad.id} salad={salad} onAddToCart={onAddToCart} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};