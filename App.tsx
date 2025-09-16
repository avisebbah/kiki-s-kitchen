import React, { useState } from "react";
import { Card, CardBody, CardFooter, Chip, Dropdown, DropdownTrigger, DropdownMenu, DropdownItem, Button, Badge, Spacer } from "@heroui/react";
import { Icon } from "@iconify/react";
import { SaladMenu } from "./components/salad-menu";
import { ShoppingCart } from "./components/shopping-cart";
import { useCart } from "./hooks/useCart";

export default function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { cart, addToCart, updateQuantity, removeFromCart, clearCart, getItemCount } = useCart();

  const handleCheckout = (customerName: string, deliveryAddress: string) => {
    // Generate order summary for WhatsApp message
    const orderSummary = cart.items.map(item => 
      `${item.name}${item.variationLabel ? ` (${item.variationLabel})` : ''} x${item.quantity} - ₪${item.price * item.quantity}`
    ).join('\n');
    
    const message = `הזמנה חדשה מהמטבח של קיקי:

פרטי לקוח:
שם: ${customerName}
כתובת למשלוח: ${deliveryAddress}

פריטים שהוזמנו:
${orderSummary}

סה"כ: ₪${cart.total}

אשמח לשלם בביט`;
    
    const phoneNumber = '972509214848'; // Israeli phone number format
    const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    
    // Open WhatsApp with order details
    window.open(whatsappLink, '_blank');
    
    // Close cart modal
    setIsCartOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-foreground">
      <header className="bg-white shadow-sm py-4 sticky top-0 z-10">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Icon icon="lucide:salad" className="text-primary-500 text-2xl" />
            <h1 className="text-xl font-bold">המטבח של קיקי</h1>
          </div>
          <div className="flex items-center gap-2">
            <Button 
              variant="light" 
              startContent={<Icon icon="lucide:phone" className="text-primary-500" />}
              className="font-medium"
            >
              הזמנה: 050-9214848
            </Button>
            <Button
              variant="flat"
              color="primary"
              startContent={<Icon icon="lucide:shopping-cart" />}
              onClick={() => setIsCartOpen(true)}
              className="relative"
            >
              סל קניות
              {getItemCount() > 0 && (
                <Badge 
                  content={getItemCount()} 
                  color="danger" 
                  placement="top-right"
                  className="absolute -top-1 -right-1"
                />
              )}
            </Button>
          </div>
        </div>
      </header>
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col items-center mb-8 text-center">
            <img src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663153209062/GxCGCxqlFVuanWjb.png" alt="Kiki Logo" className="mx-auto mb-4 h-20 sm:h-24 md:h-28" />
            <h2 className="text-3xl font-bold mb-2">תפריט סלטים</h2>
            <p className="text-slate-600 max-w-2xl">
              הסלטים שלנו מוכנים טריים מדי יום עם מיטב הירקות מהשוק המקומי. 
              כל הסלטים כשרים, טריים, מתובלים בקפידה וללא חומרים משמרים.
            </p>
          </div>
          
          <SaladMenu onAddToCart={addToCart} />
        </div>
      </main>
      
      <footer className="bg-white border-t border-slate-200 py-6 mt-12">
        <div className="container mx-auto px-4 text-center text-slate-600">
          <p>© 2024 המטבח של קיקי. כל הזכויות שמורות.</p>
        </div>
      </footer>

      <ShoppingCart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeFromCart}
        onCheckout={handleCheckout}
      />
    </div>
  );
}