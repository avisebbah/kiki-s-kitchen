export interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
  variationLabel?: string;
}

export interface Cart {
  items: CartItem[];
  total: number;
}

