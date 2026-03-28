import { Service, Product, Testimonial } from './types';

export const PHONE_NUMBER = "51917642378";
export const WHATSAPP_LINK = `https://wa.me/${PHONE_NUMBER}`;

export const SERVICES: Service[] = [
  {
    id: 'pantalla',
    title: 'Cambio de Pantalla',
    description: 'Reparación de pantallas rotas o táctiles dañados con repuestos de alta calidad.',
    icon: 'Smartphone',
    waMessage: 'Hola, necesito reparar la pantalla de mi celular'
  },
  {
    id: 'bateria',
    title: 'Reparación de Batería',
    description: 'Cambio de baterías que se descargan rápido o están hinchadas.',
    icon: 'BatteryCharging',
    waMessage: 'Hola, necesito cambiar la batería de mi celular'
  },
  {
    id: 'camara',
    title: 'Cambio de Cámara',
    description: 'Solución a cámaras borrosas, con manchas o que no abren.',
    icon: 'Camera',
    waMessage: 'Hola, tengo problemas con la cámara de mi celular'
  },
  {
    id: 'carga',
    title: 'Reparación de Carga',
    description: 'Limpieza o cambio de pin de carga si tu celular no reconoce el cargador.',
    icon: 'Zap',
    waMessage: 'Hola, mi celular no carga correctamente'
  },
  {
    id: 'placa',
    title: 'Reparación de Placa',
    description: 'Micro-soldadura y reparación de fallas complejas en la placa base.',
    icon: 'Cpu',
    waMessage: 'Hola, mi celular tiene una falla en la placa'
  },
  {
    id: 'software',
    title: 'Software / Flasheo',
    description: 'Actualizaciones, desbloqueos y solución a errores de sistema.',
    icon: 'Code',
    waMessage: 'Hola, necesito ayuda con el software de mi celular'
  },
  {
    id: 'botones',
    title: 'Cambio de Botones',
    description: 'Reparación de botones de encendido o volumen que no funcionan.',
    icon: 'ToggleRight',
    waMessage: 'Hola, los botones de mi celular no funcionan'
  },
  {
    id: 'datos',
    title: 'Recuperación de Datos',
    description: 'Recuperamos tus fotos y archivos de celulares dañados.',
    icon: 'Database',
    waMessage: 'Hola, necesito recuperar datos de un celular dañado'
  }
];

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Audífonos Bluetooth Gamer',
    description: 'Baja latencia, sonido envolvente y luces LED.',
    price: 'S/ 85.00',
    category: 'audifonos',
    image: 'https://picsum.photos/seed/gamer-headphones/400/400'
  },
  {
    id: '2',
    name: 'Cargador Carga Rápida 20W',
    description: 'Compatible con iPhone y Android, incluye cable Tipo C.',
    price: 'S/ 45.00',
    category: 'cargadores',
    image: 'https://picsum.photos/seed/charger-20w/400/400'
  },
  {
    id: '3',
    name: 'Funda Antigolpes Premium',
    description: 'Máxima protección para modelos Samsung y iPhone.',
    price: 'S/ 25.00',
    category: 'fundas',
    image: 'https://picsum.photos/seed/phone-case/400/400'
  },
  {
    id: '4',
    name: 'Audífonos In-Ear Pro',
    description: 'Cancelación de ruido y estuche de carga inalámbrica.',
    price: 'S/ 120.00',
    category: 'audifonos',
    image: 'https://picsum.photos/seed/earbuds/400/400'
  },
  {
    id: '5',
    name: 'Cable USB-C a Lightning',
    description: 'Certificado MFi, 1.2 metros de largo.',
    price: 'S/ 35.00',
    category: 'cargadores',
    image: 'https://picsum.photos/seed/usb-cable/400/400'
  },
  {
    id: '6',
    name: 'Funda Transparente Reforzada',
    description: 'No se amarillea, bordes elevados para cámara.',
    price: 'S/ 15.00',
    category: 'fundas',
    image: 'https://picsum.photos/seed/clear-case/400/400'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Juan Pérez',
    text: 'Excelente servicio, repararon mi pantalla en menos de 2 horas. Muy profesionales.',
    rating: 5,
    avatar: 'https://i.pravatar.cc/150?u=juan'
  },
  {
    id: '2',
    name: 'María García',
    text: 'Compré unos audífonos y cargador, la calidad es muy buena y el precio justo.',
    rating: 5,
    avatar: 'https://i.pravatar.cc/150?u=maria'
  },
  {
    id: '3',
    name: 'Carlos Quispe',
    text: 'Técnicos honestos. Me dijeron el problema real y no me cobraron de más. Recomendados.',
    rating: 5,
    avatar: 'https://i.pravatar.cc/150?u=carlos'
  }
];

export const BRANDS = [
  'Samsung', 'Apple', 'Xiaomi', 'Motorola', 'Huawei', 'Oppo', 'Vivo', 'LG', 'Nokia'
];
