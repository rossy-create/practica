export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  waMessage: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: string;
  category: 'audifonos' | 'cargadores' | 'fundas';
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  text: string;
  rating: number;
  avatar: string;
}
