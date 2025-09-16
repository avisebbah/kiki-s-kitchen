import React, { useState } from 'react';
import { 
  Modal, 
  ModalContent, 
  ModalHeader, 
  ModalBody, 
  ModalFooter, 
  Button, 
  Card, 
  CardBody,
  Divider,
  Chip,
  Input
} from '@heroui/react';
import { Icon } from '@iconify/react';
import { Cart } from '../types/cart';

interface ShoppingCartProps {
  isOpen: boolean;
  onClose: () => void;
  cart: Cart;
  onUpdateQuantity: (itemId: number, quantity: number) => void;
  onRemoveItem: (itemId: number) => void;
  onCheckout: (customerName: string, deliveryAddress: string) => void;
}

export const ShoppingCart: React.FC<ShoppingCartProps> = ({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout
}) => {
  const [customerName, setCustomerName] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');

  const handleQuantityChange = (itemId: number, change: number) => {
    const item = cart.items.find(item => item.id === itemId);
    if (item) {
      const newQuantity = item.quantity + change;
      if (newQuantity > 0) {
        onUpdateQuantity(itemId, newQuantity);
      }
    }
  };

  const handleCheckout = () => {
    onCheckout(customerName, deliveryAddress);
  };

  return (
    <Modal 
      isOpen={isOpen} 
      onClose={onClose}
      size="2xl"
      scrollBehavior="inside"
      placement="center"
    >
      <ModalContent>
        <ModalHeader className="flex items-center gap-2">
          <Icon icon="lucide:shopping-cart" className="text-xl" />
          <span>סל הקניות</span>
          {cart.items.length > 0 && (
            <Chip color="primary" size="sm">
              {cart.items.reduce((sum, item) => sum + item.quantity, 0)} פריטים
            </Chip>
          )}
        </ModalHeader>
        
        <ModalBody>
          {cart.items.length === 0 ? (
            <div className="text-center py-8">
              <Icon icon="lucide:shopping-cart" className="text-4xl text-slate-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">הסל ריק</h3>
              <p className="text-slate-600">הוסף סלטים לסל כדי להמשיך</p>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.items.map((item) => (
                <Card key={item.id} className="shadow-sm">
                  <CardBody className="p-4">
                    <div className="flex items-center gap-4">
                      <img 
                        src={item.image} 
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                      
                      <div className="flex-1">
                        <h4 className="font-medium text-lg">{item.name}</h4>
                        {item.variationLabel && (
                          <p className="text-sm text-primary-600">{item.variationLabel}</p>
                        )}
                        <p className="text-slate-600">₪{item.price} ליחידה</p>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <Button
                          size="sm"
                          variant="ghost"
                          isIconOnly
                          onClick={() => handleQuantityChange(item.id, -1)}
                          isDisabled={item.quantity === 1}
                        >
                          <Icon icon="lucide:minus" />
                        </Button>
                        
                        <span className="text-lg font-medium min-w-[2rem] text-center">
                          {item.quantity}
                        </span>
                        
                        <Button
                          size="sm"
                          variant="ghost"
                          isIconOnly
                          onClick={() => handleQuantityChange(item.id, 1)}
                        >
                          <Icon icon="lucide:plus" />
                        </Button>
                      </div>
                      
                      <div className="text-left">
                        <p className="font-bold text-lg">₪{item.price * item.quantity}</p>
                        <Button
                          size="sm"
                          variant="light"
                          color="danger"
                          isIconOnly
                          onClick={() => onRemoveItem(item.id)}
                        >
                          <Icon icon="lucide:trash-2" />
                        </Button>
                      </div>
                    </div>
                  </CardBody>
                </Card>
              ))}
              
              <Divider />
              
              <div className="space-y-4">
                <h4 className="text-lg font-medium">פרטי הזמנה</h4>
                <Input
                  label="שם הלקוח"
                  placeholder="הכנס את שמך המלא"
                  value={customerName}
                  onValueChange={setCustomerName}
                  isRequired
                  variant="bordered"
                />
                <Input
                  label="כתובת למשלוח"
                  placeholder="הכנס כתובת מלאה למשלוח"
                  value={deliveryAddress}
                  onValueChange={setDeliveryAddress}
                  isRequired
                  variant="bordered"
                />
              </div>
              
              <Divider />
              
              <div className="flex justify-between items-center text-xl font-bold">
                <span>סה"כ:</span>
                <span>₪{cart.total}</span>
              </div>
            </div>
          )}
        </ModalBody>
        
        <ModalFooter>
          <Button variant="light" onPress={onClose}>
            המשך קניות
          </Button>
          {cart.items.length > 0 && (
            <Button 
              color="primary" 
              onPress={handleCheckout}
              endContent={<Icon icon="lucide:message-circle" />}
              isDisabled={!customerName.trim() || !deliveryAddress.trim()}
            >
              הזמן בוואטסאפ + ביט
            </Button>
          )}
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};

