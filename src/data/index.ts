import { MenuItem, Branch, Testimonial } from '../types';

export const menuItems: MenuItem[] = [
  {
    id: '1',
    name: 'Paket 1',
    price: 12000,
    description: 'Nasi putih, ayam goreng, sambal, lalapan, dan es teh manis',
    image: 'https://images.pexels.com/photos/1640772/pexels-photo-1640772.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'Paket'
  },
  {
    id: '2',
    name: 'Paket 2',
    price: 15000,
    description: 'Nasi putih, ayam bakar, tempe, tahu, sambal, dan es teh manis',
    image: 'https://images.pexels.com/photos/376464/pexels-photo-376464.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'Paket'
  },
  {
    id: '3',
    name: 'Paket 3',
    price: 18000,
    description: 'Nasi putih, ayam geprek, sambal bawang, kerupuk, dan es jeruk',
    image: 'https://images.pexels.com/photos/955137/pexels-photo-955137.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'Paket'
  },
  {
    id: '4',
    name: 'Nasi Garang Asem',
    price: 18000,
    description: 'Nasi hangat dengan garang asem ikan patin, sambal, dan lalapan segar',
    image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'Menu Spesial'
  },
  {
    id: '5',
    name: 'Nasi Pecel Lele',
    price: 15000,
    description: 'Nasi dengan lele goreng crispy, sambal pecel, lalapan, dan kerupuk',
    image: 'https://images.pexels.com/photos/761361/pexels-photo-761361.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'Menu Spesial'
  },
  {
    id: '6',
    name: 'Ayam Kampung',
    price: 12000,
    description: 'Ayam kampung goreng pilihan dengan bumbu tradisional, sambal, dan lalapan',
    image: 'https://images.pexels.com/photos/607497/pexels-photo-607497.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'Menu Spesial'
  },
  {
    id: '7',
    name: 'Bebek Ireng',
    price: 14000,
    description: 'Bebek goreng renyah dengan sambal korek, lalapan segar, dan nasi hangat',
    image: 'https://images.pexels.com/photos/670823/pexels-photo-670823.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'Menu Spesial'
  }
];

export const branches: Branch[] = [
  {
    id: '1',
    name: 'Han\'s Restaurant Jakarta',
    city: 'Jakarta',
    address: 'Jl. Sudirman No. 123, Jakarta Selatan 12190',
    phone: '+6289620928296',
    hours: 'Senin - Minggu: 08:00 - 22:00',
    mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.521260322283!2d106.8195613!3d-6.194741!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f5d2e764b12d%3A0x3d2ad6a2e2a2a2a2!2sJakarta%2C%20Indonesia!5e0!3m2!1sen!2sus!4v1234567890'
  },
  {
    id: '2',
    name: 'Han\'s Restaurant Bandung',
    city: 'Bandung',
    address: 'Jl. Asia Afrika No. 45, Bandung 40112',
    phone: '+6289620928297',
    hours: 'Senin - Minggu: 08:00 - 22:00',
    mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.7984671286!2d107.6082382!3d-6.914744!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68e6398252477f%3A0x146a1d0a2a2a2a2a!2sBandung%2C%20Indonesia!5e0!3m2!1sen!2sus!4v1234567890'
  },
  {
    id: '3',
    name: 'Han\'s Restaurant Surabaya',
    city: 'Surabaya',
    address: 'Jl. Tunjungan No. 78, Surabaya 60275',
    phone: '+6289620928298',
    hours: 'Senin - Minggu: 08:00 - 22:00',
    mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3957.6794!2d112.737837!3d-7.257472!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd7fbf8381ac2b1%3A0x2a2a2a2a2a2a2a2a!2sSurabaya%2C%20Indonesia!5e0!3m2!1sen!2sus!4v1234567890'
  }
];

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Rina Permata',
    rating: 5,
    comment: 'Makanannya enak banget! Pelayanan cepat dan harga terjangkau. Suka banget sama Nasi Garang Asem nya. Recommended!',
    avatar: 'https://images.pexels.com/photos/3764119/pexels-photo-3764119.jpeg?auto=compress&cs=tinysrgb&w=100'
  },
  {
    id: '2',
    name: 'Budi Santoso',
    rating: 5,
    comment: 'Tempatnya nyaman, makanan segar, dan pelayanannya ramah. QR Menu nya praktis, ga perlu antri lama. Pasti balik lagi!',
    avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=100'
  },
  {
    id: '3',
    name: 'Anita Dewi',
    rating: 4,
    comment: 'Ayam Kampung nya lezat, bumbu meresap sempurna. Suami dan anak-anak suka banget. Value for money!',
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100'
  }
];

export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(price);
};

export const generateOrderNumber = (): string => {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `HR-${timestamp}-${random}`;
};
