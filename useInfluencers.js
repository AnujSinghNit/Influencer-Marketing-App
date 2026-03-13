import { useState, useEffect } from 'react';

const generateFollowers = () => Math.floor(Math.random() * 900000) + 10000;
const generateEngagement = () => (Math.random() * 9 + 1).toFixed(1);

export const useInfluencers = () => {
  const [influencers, setInfluencers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchInfluencers = async () => {
      try {
        setLoading(true);
        const response = await fetch('https://randomuser.me/api/?results=20');
        const data = await response.json();
        const mapped = data.results.map((user, index) => ({
          id: `${user.login.uuid}`,
          name: `${user.name.first} ${user.name.last}`,
          profileImage: user.picture.large,
          thumbnail: user.picture.medium,
          city: user.location.city,
          country: user.location.country,
          email: user.email,
          phone: user.phone,
          followers: generateFollowers(),
          engagementRate: generateEngagement(),
          username: `@${user.login.username}`,
          gender: user.gender,
          age: user.dob.age,
          nationality: user.nat,
        }));
        setInfluencers(mapped);
      } catch (err) {
        setError('Failed to fetch influencers. Please try again.');
      } finally {
        setLoading(false);
      }
    };
    fetchInfluencers();
  }, []);

  return { influencers, loading, error };
};
