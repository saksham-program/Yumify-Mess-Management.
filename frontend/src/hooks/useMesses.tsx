import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';

export interface MessData {
  id: string;
  name: string;
  description: string | null;
  address: string;
  city: string;
  rating: number;
  isVeg: boolean;
  isNonVeg: boolean;
  breakfastPrice: number;
  lunchPrice: number;
  dinnerPrice: number;
  openingTime: string;
  closingTime: string;
  imageUrl: string | null;
  isActive: boolean;
  ownerId: string;
}

// Mock data to use while database is being populated
const mockMesses: MessData[] = [
  {
    id: 'mock-1',
    name: 'Shree Krishna Mess',
    description: 'Authentic North Indian home-style cooking with fresh ingredients and traditional recipes.',
    address: '123 Main Road, Near Central Market',
    city: 'New Delhi',
    rating: 4.5,
    isVeg: true,
    isNonVeg: false,
    breakfastPrice: 40,
    lunchPrice: 70,
    dinnerPrice: 90,
    openingTime: '07:00',
    closingTime: '22:00',
    imageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop',
    isActive: true,
    ownerId: '',
  },
  {
    id: 'mock-2',
    name: 'Annapurna Bhojanalaya',
    description: 'Authentic South Indian cuisine with crispy dosas, fluffy idlis, and aromatic filter coffee.',
    address: '456 Temple Road, South Colony',
    city: 'Chennai',
    rating: 4.8,
    isVeg: true,
    isNonVeg: false,
    breakfastPrice: 35,
    lunchPrice: 60,
    dinnerPrice: 50,
    openingTime: '06:00',
    closingTime: '21:00',
    imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop',
    isActive: true,
    ownerId: '',
  },
  {
    id: 'mock-3',
    name: 'Govind Pure Veg',
    description: 'Traditional Gujarati thali with unlimited servings. Experience the authentic flavors of Gujarat.',
    address: '789 Gujarat Nagar, West Side',
    city: 'Ahmedabad',
    rating: 4.2,
    isVeg: true,
    isNonVeg: false,
    breakfastPrice: 45,
    lunchPrice: 90,
    dinnerPrice: 100,
    openingTime: '08:00',
    closingTime: '22:00',
    imageUrl: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=300&fit=crop',
    isActive: true,
    ownerId: '',
  },
  {
    id: 'mock-4',
    name: 'Maa Tara Mess',
    description: 'Authentic Bengali home-style cooking. From macher jhol to mishti doi, we serve love on every plate.',
    address: '321 Bengal Colony, East Road',
    city: 'Kolkata',
    rating: 4.6,
    isVeg: false,
    isNonVeg: true,
    breakfastPrice: 50,
    lunchPrice: 65,
    dinnerPrice: 85,
    openingTime: '07:00',
    closingTime: '21:30',
    imageUrl: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&h=300&fit=crop',
    isActive: true,
    ownerId: '',
  },
  {
    id: 'mock-5',
    name: 'Sagar Ratna',
    description: 'Multi-cuisine restaurant offering a variety of Indian and Continental dishes.',
    address: '555 Commercial Complex, Main Market',
    city: 'Mumbai',
    rating: 4.3,
    isVeg: true,
    isNonVeg: true,
    breakfastPrice: 80,
    lunchPrice: 100,
    dinnerPrice: 120,
    openingTime: '06:00',
    closingTime: '23:00',
    imageUrl: 'https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=400&h=300&fit=crop',
    isActive: true,
    ownerId: '',
  },
  {
    id: 'mock-6',
    name: 'Punjabi Dhaba',
    description: 'Authentic Punjabi dhaba experience with tandoor specialties, lassi, and the famous butter chicken.',
    address: '777 Highway Road, Truck Point',
    city: 'Amritsar',
    rating: 4.4,
    isVeg: false,
    isNonVeg: true,
    breakfastPrice: 60,
    lunchPrice: 80,
    dinnerPrice: 100,
    openingTime: '07:00',
    closingTime: '22:30',
    imageUrl: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop',
    isActive: true,
    ownerId: '',
  },
];

export const useMesses = () => {
  const [messes, setMesses] = useState<MessData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchMesses = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const { data, error: fetchError } = await supabase
        .from('messes')
        .select('*')
        .eq('is_active', true)
        .order('rating', { ascending: false });

      if (fetchError) {
        console.error('Error fetching messes:', fetchError);
        // Fall back to mock data
        setMesses(mockMesses);
        return;
      }

      if (data && data.length > 0) {
        const formattedMesses: MessData[] = data.map(mess => ({
          id: mess.id,
          name: mess.name,
          description: mess.description,
          address: mess.address,
          city: mess.city,
          rating: Number(mess.rating) || 4.0,
          isVeg: mess.is_veg || false,
          isNonVeg: mess.is_non_veg || false,
          breakfastPrice: Number(mess.breakfast_price) || 50,
          lunchPrice: Number(mess.lunch_price) || 80,
          dinnerPrice: Number(mess.dinner_price) || 80,
          openingTime: mess.opening_time || '08:00',
          closingTime: mess.closing_time || '21:00',
          imageUrl: mess.image_url,
          isActive: mess.is_active || true,
          ownerId: mess.owner_id,
        }));
        setMesses(formattedMesses);
      } else {
        // Use mock data if no messes in database
        setMesses(mockMesses);
      }
    } catch (err) {
      console.error('Error in fetchMesses:', err);
      setMesses(mockMesses);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchMesses();
  }, []);

  const getMessById = (id: string): MessData | undefined => {
    return messes.find(mess => mess.id === id);
  };

  const isMessOpen = (mess: MessData): boolean => {
    const now = new Date();
    const currentTime = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
    return currentTime >= mess.openingTime && currentTime <= mess.closingTime;
  };

  return {
    messes,
    isLoading,
    error,
    refreshMesses: fetchMesses,
    getMessById,
    isMessOpen,
  };
};
