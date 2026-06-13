export interface MenuItem {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  category: string;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface Branch {
  id: string;
  name: string;
  city: string;
  address: string;
  phone: string;
  hours: string;
  mapEmbed: string;
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  comment: string;
  avatar: string;
}

export interface Order {
  orderNumber: string;
  items: CartItem[];
  customerName: string;
  phoneNumber: string;
  tableNumber: string;
  notes: string;
  total: number;
  status: OrderStatus;
  createdAt: Date;
}

export type OrderStatus = 'received' | 'preparing' | 'cooking' | 'ready' | 'completed';

export interface Reservation {
  id: string;
  name: string;
  phoneNumber: string;
  numberOfPeople: number;
  date: string;
  time: string;
  createdAt: Date;
}
