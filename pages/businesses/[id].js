import { useRouter } from 'next/router';
import { supabase } from '../../supabase';
import { useEffect, useState } from 'react';

export default function BusinessDetail() {
  const router = useRouter();
  const { id } = router.query;

  const [business, setBusiness] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBusiness = async () => {
      if (!id) return;

      const { data, error } = await supabase
        .from('businesses')
        .select('*')
        .eq('id', id)
        .single();

      if (error) {
        console.error('Error fetching business:', error);
      } else {
        setBusiness(data);
      }

      setLoading(false);
    };

    fetchBusiness();
  }, [id]);

  if (loading) {
    return <div className="p-4">Loading...</div>;
  }

  if (!business) {
    return <div className="p-4">Business not found.</div>;
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">{business.name}</h1>
      <img
        src={business.photo_url || '/placeholder-image.png'}
        alt={business.name}
        className="w-full h-64 object-cover rounded mb-4"
      />
      <p className="text-lg mb-2">
        <strong>Category:</strong> {business.category}
      </p>
      <p className="text-lg mb-2">
        <strong>Location:</strong> {business.location}
      </p>
      <p className="text-gray-700 mb-4">{business.description}</p>

      {/* Placeholder for future features like reviews */}
      <div className="mt-6 p-4 border rounded">
        <h2 className="text-xl font-semibold mb-2">Reviews</h2>
        <p className="text-gray-500">Coming soon...</p>
      </div>
    </div>
  );
}