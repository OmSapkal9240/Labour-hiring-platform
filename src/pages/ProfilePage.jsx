import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';
import { useAuth } from '../context/AuthContext';

const ProfilePage = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [location, setLocation] = useState('');
  const [avatarUrl, setAvatarUrl] = useState(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      const { data, error } = await supabase
        .from('users')
        .select('name, contact, location, avatar_url')
        .eq('id', user.id)
        .single();

      if (error) {
        console.warn(error.message);
      } else if (data) {
        setName(data.name);
        setContact(data.contact);
        setLocation(data.location);
        setAvatarUrl(data.avatar_url);
      }
      setLoading(false);
    };

    fetchProfile();
  }, [user]);

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase
      .from('users')
      .update({ name, contact, location })
      .eq('id', user.id);

    if (error) {
      alert(error.message);
    }
    setLoading(false);
  };

  const handleUploadAvatar = async (event) => {
    try {
      setUploading(true);
      if (!event.target.files || event.target.files.length === 0) {
        throw new Error('You must select an image to upload.');
      }

      const file = event.target.files[0];
      const fileExt = file.name.split('.').pop();
      const fileName = `${user.id}.${fileExt}`;
      const filePath = `${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('avatars')
        .upload(filePath, file, { upsert: true });

      if (uploadError) {
        throw uploadError;
      }

      const { error: updateError } = await supabase
        .from('users')
        .update({ avatar_url: filePath })
        .eq('id', user.id);

      if (updateError) {
        throw updateError;
      }

      setAvatarUrl(filePath);
    } catch (error) {
      alert(error.message);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0b0f19] text-white">
      <div className="bg-gray-800 p-8 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-3xl font-bold text-center mb-6">Profile</h2>
        <div className="flex justify-center mb-6">
          {avatarUrl ? (
            <img
              src={`${supabase.storage.url}/avatars/${avatarUrl}`}
              alt="Avatar"
              className="w-32 h-32 rounded-full"
            />
          ) : (
            <div className="w-32 h-32 bg-gray-700 rounded-full" />
          )}
        </div>
        <form onSubmit={handleUpdateProfile}>
          <div className="mb-4">
            <label htmlFor="name">Name</label>
            <input
              id="name"
              type="text"
              value={name || ''}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="mb-4">
            <label htmlFor="contact">Contact</label>
            <input
              id="contact"
              type="text"
              value={contact || ''}
              onChange={(e) => setContact(e.target.value)}
            />
          </div>
          <div className="mb-4">
            <label htmlFor="location">Location</label>
            <input
              id="location"
              type="text"
              value={location || ''}
              onChange={(e) => setLocation(e.target.value)}
            />
          </div>
          <div className="mb-6">
            <label htmlFor="avatar">Avatar</label>
            <input
              id="avatar"
              type="file"
              accept="image/*"
              onChange={handleUploadAvatar}
              disabled={uploading}
            />
          </div>
          <button type="submit" disabled={loading}>
            {loading ? 'Saving...' : 'Save'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ProfilePage;
