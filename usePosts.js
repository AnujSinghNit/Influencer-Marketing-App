import { useState, useEffect } from 'react';

export const usePosts = (userId) => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!userId) return;
    const fetchPosts = async () => {
      try {
        setLoading(true);
        // userId is UUID string, use a numeric index for the API
        const numericId = (Math.abs(userId.charCodeAt(0) + userId.charCodeAt(1)) % 10) + 1;
        const response = await fetch(
          `https://jsonplaceholder.typicode.com/posts?userId=${numericId}&_limit=5`
        );
        const data = await response.json();
        setPosts(data);
      } catch (err) {
        setError('Failed to load campaign posts.');
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, [userId]);

  return { posts, loading, error };
};
