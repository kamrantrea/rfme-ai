import { useState, useEffect } from 'react';
import Link from 'next/link';
import { supabase } from '../supabase';

export default function Home() {
  const [businesses, setBusinesses] = useState([]);
  const [filteredBusinesses, setFilteredBusinesses] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [locationFilter, setLocationFilter] = useState('');

  useEffect(() => {
    const fetchBusinesses = async () => {
      const { data, error } = await supabase.from('businesses').select('*');
      if (error) {
        console.error('Error fetching businesses:', error);
      } else {
        setBusinesses(data);
        setFilteredBusinesses(data);
      }
    };

    fetchBusinesses();
  }, []);

  useEffect(() => {
    let filtered = businesses;

    if (searchTerm) {
      filtered = filtered.filter((business) =>
        business.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        business.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (categoryFilter) {
      filtered = filtered.filter((business) => business.category === categoryFilter);
    }

    if (locationFilter) {
      filtered = filtered.filter((business) => business.location === locationFilter);
    }

    setFilteredBusinesses(filtered);
  }, [searchTerm, categoryFilter, locationFilter, businesses]);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">Businesses</h1>

      <div className="mb-4 flex flex-wrap gap-4">
        <input
          type="text"
          placeholder="Search by name or description..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="p-2 border rounded w-full sm:w-1/3"
        />

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="p-2 border rounded w-full sm:w-1/6"
        >
          <option value="">All Categories</option>
          {/* Add your categories here */}
          <option value="Café">Café</option>
          <option value="Restaurant">Restaurant</option>
          <option value="Shop">Shop</option>
        </select>

        <select
          value={locationFilter}
          onChange={(e) => setLocationFilter(e.target.value)}
          className="p-2 border rounded w-full sm:w-1/6"
        >
          <option value="">All Locations</option>
          {/* Add your locations here */}
          <option value="Dublin">Dublin</option>
          <option value="Cork">Cork</option>
          <option value="Galway">Galway</option>
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredBusinesses.map((business) => (
          <div key={business.id} className="p-4 border rounded shadow">
            <Link href={`/businesses/${business.id}`}>
              <img
                src={business.photo_url || '/placeholder-image.png'}
                alt={business.name}
                className="h-32 w-full object-cover mb-2 rounded cursor-pointer hover:opacity-80"
              />
            </Link>
            <h2 className="text-xl font-semibold">
              <Link href={`/businesses/${business.id}`}>{business.name}</Link>
            </h2>
            <p className="text-gray-600">{business.category}</p>
            <p className="text-sm mt-2 text-gray-800">{business.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}