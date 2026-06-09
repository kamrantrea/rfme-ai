import { useState } from 'react';
import { supabase } from '../supabase';

export default function Admin() {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [photo, setPhoto] = useState(null);
  const [message, setMessage] = useState('');

  const handleFormSubmit = async (e) => {
    e.preventDefault();

    // Validate form inputs
    if (!name || !category || !location || !description) {
      setMessage('Please fill in all required fields.');
      return;
    }

    try {
      // Upload photo to Supabase storage (if any)
      let photo_url = '';
      if (photo) {
        const { data, error } = await supabase.storage
          .from('businesses')
          .upload(`photos/${Date.now()}_${photo.name}`, photo);

        if (error) {
          throw error;
        }

        photo_url = `${process.env.SUPABASE_URL}/storage/v1/object/public/${data.path}`;
      }

      // Insert business data into Supabase
      const { error } = await supabase.from('businesses').insert([
        { name, category, location, description, photo_url },
      ]);

      if (error) {
        throw error;
      }

      setMessage('Business created successfully!');
      setName('');
      setCategory('');
      setLocation('');
      setDescription('');
      setPhoto(null);
    } catch (err) {
      console.error('Error creating business:', err);
      setMessage('An error occurred while creating the business.');
    }
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Admin - Add New Business</h1>

      {message && <div className="mb-4 p-2 bg-green-200 text-green-800">{message}</div>}

      <form onSubmit={handleFormSubmit} className="space-y-4">
        <div>
          <label className="block mb-2 font-semibold">Business Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="p-2 border rounded w-full"
            placeholder="Enter business name"
            required
          />
        </div>

        <div>
          <label className="block mb-2 font-semibold">Category</label>
          <input
            type="text"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="p-2 border rounded w-full"
            placeholder="Enter category (e.g., Restaurant)"
            required
          />
        </div>

        <div>
          <label className="block mb-2 font-semibold">Location</label>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="p-2 border rounded w-full"
            placeholder="Enter location (e.g., Dublin)"
            required
          />
        </div>

        <div>
          <label className="block mb-2 font-semibold">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="p-2 border rounded w-full"
            placeholder="Enter a short description"
            required
          ></textarea>
        </div>

        <div>
          <label className="block mb-2 font-semibold">Photo (optional)</label>
          <input
            type="file"
            onChange={(e) => setPhoto(e.target.files[0])}
            className="p-2 border rounded w-full"
          />
        </div>

        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Add Business
        </button>
      </form>
    </div>
  );
}