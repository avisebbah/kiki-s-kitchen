import React, { useState } from "react";
import { Card, CardBody, CardFooter, Button, Badge, Chip } from "@heroui/react";
import { Icon } from "@iconify/react";
import { Salad } from "../types/salad";

interface SaladCardProps {
  salad: Salad;
  onAddToCart: (salad: Salad, quantity: number) => void;
}

export const SaladCard: React.FC<SaladCardProps> = ({ salad, onAddToCart }) => {
  const [quantity, setQuantity] = useState(1);
  const [selectedVariation, setSelectedVariation] = useState(0);
  const [isExpanded, setIsExpanded] = React.useState(false);
  
  const dietaryIcons = {
    vegetarian: { icon: "lucide:leaf", label: "צמחוני" },
    vegan: { icon: "lucide:sprout", label: "טבעוני" },
    "gluten-free": { icon: "lucide:wheat-off", label: "ללא גלוטן" },
    spicy: { icon: "lucide:flame", label: "חריף" }
  };

  // Get current price based on selected variation
  const getCurrentPrice = () => {
    if (salad.variations && salad.variations.length > 0) {
      return salad.variations[selectedVariation].price;
    }
    return salad.price || 0;
  };

  // Get current weight label
  const getCurrentWeightLabel = () => {
    if (salad.variations && salad.variations.length > 0) {
      return salad.variations[selectedVariation].label;
    }
    return "";
  };

  return (
    <Card className="overflow-visible">
      <CardBody className="p-0 overflow-hidden">
        <div className="relative">
          <img
            src={salad.image}
            alt={`תמונה של ${salad.name}`}
            className="w-full h-56 object-cover" // Changed height from h-48 to h-56
          />

        </div>
        
        <div className="p-4">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-xl font-bold">{salad.name}</h3>
            <Chip color="primary" variant="flat" className="font-medium">
              ₪{getCurrentPrice()}
            </Chip>
          </div>
          <div className="flex gap-1 mt-2">
            {salad.dietary.map((diet) => (
              <Chip
                key={diet}
                color={diet === "spicy" ? "danger" : "primary"}
                variant="flat"
                size="sm"
                startContent={
                  <Icon 
                    icon={dietaryIcons[diet as keyof typeof dietaryIcons]?.icon || "lucide:info"} 
                    className="text-sm"
                  />
                }
              >
                {dietaryIcons[diet as keyof typeof dietaryIcons]?.label || diet}
              </Chip>
            ))}
          </div>
          
          <p className="text-slate-600 mb-3">{salad.description}</p>
          
          {/* Weight Selection */}
          {salad.variations && salad.variations.length > 0 && (
            <div className="mb-3">
              <h4 className="text-sm font-semibold mb-2">בחר משקל:</h4>
              <div className="flex gap-2">
                {salad.variations.map((variation, index) => (
                  <Button
                    key={index}
                    variant={selectedVariation === index ? "solid" : "bordered"}
                    color="primary"
                    size="sm"
                    onClick={() => setSelectedVariation(index)}
                    className="flex-1"
                  >
                    {variation.label} - ₪{variation.price}
                  </Button>
                ))}
              </div>
            </div>
          )}
          
          <div className={`overflow-hidden transition-all duration-300 ${isExpanded ? 'max-h-96' : 'max-h-0'}`}>
            <div className="mt-4">
              <h4 className="text-sm font-semibold mb-2">מרכיבים:</h4>
              <ul className="text-sm text-slate-600 list-disc list-inside space-y-1">
                {salad.ingredients.map((ingredient, index) => (
                  <li key={index}>{ingredient}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </CardBody>
      
      <CardFooter className="flex justify-between items-center px-4 py-3 border-t border-slate-100">
        <Button
          variant="light"
          color="primary"
          size="sm"
          onClick={() => setIsExpanded(!isExpanded)}
          endContent={
            <Icon 
              icon={isExpanded ? "lucide:chevron-up" : "lucide:chevron-down"} 
              className="text-sm"
            />
          }
        >
          {isExpanded ? "הסתר מרכיבים" : "הצג מרכיבים"}
        </Button>
        
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            isIconOnly
            onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
            isDisabled={quantity === 1}
          >
            <Icon icon="lucide:minus" className="text-lg" />
          </Button>
          <span className="text-lg font-medium">{quantity}</span>
          <Button
            variant="ghost"
            size="sm"
            isIconOnly
            onClick={() => setQuantity(prev => prev + 1)}
          >
            <Icon icon="lucide:plus" className="text-lg" />
          </Button>
        </div>
        <Button
          color="primary"
          variant="solid"
          size="sm"
          endContent={<Icon icon="lucide:shopping-cart" />}
          onClick={() => {
            const saladWithVariation = {
              ...salad,
              price: getCurrentPrice(),
              selectedVariation: salad.variations ? salad.variations[selectedVariation] : undefined
            };
            onAddToCart(saladWithVariation, quantity);
          }}
        >
          הוסף לסל
        </Button>
      </CardFooter>
    </Card>
  );
};