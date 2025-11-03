import { useState, useEffect, useCallback } from 'react';

/**
 * Custom hook for fetching photos from Lorem Picsum API with pagination support
 * @param {number} limit - Number of photos per page
 * @returns {Object} - photos array, loading state, error state, and functions
 */
const usePhotos = (limit = 20) => {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  // Fetch photos from Lorem Picsum API
  const fetchPhotos = useCallback(async (pageNum = 1, append = false) => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch(
        `https://picsum.photos/v2/list?page=${pageNum}&limit=${limit}`
      );
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const newPhotos = await response.json();
      
      // Check if we've reached the end of available photos
      if (newPhotos.length === 0) {
        setHasMore(false);
        return;
      }
      
      // If less than limit returned, we're at the end
      if (newPhotos.length < limit) {
        setHasMore(false);
      }
      
      setPhotos(prevPhotos => 
        append ? [...prevPhotos, ...newPhotos] : newPhotos
      );
      
    } catch (err) {
      setError(err.message);
      console.error('Error fetching photos:', err);
    } finally {
      setLoading(false);
    }
  }, [limit]);

  // Load more photos (for infinite scroll)
  const loadMore = useCallback(() => {
    if (!loading && hasMore) {
      const nextPage = page + 1;
      setPage(nextPage);
      fetchPhotos(nextPage, true);
    }
  }, [loading, hasMore, page, fetchPhotos]);

  // Refresh photos (reload from page 1)
  const refresh = useCallback(() => {
    setPage(1);
    setHasMore(true);
    fetchPhotos(1, false);
  }, [fetchPhotos]);

  // Fetch initial photos on mount
  useEffect(() => {
    fetchPhotos(1, false);
  }, [fetchPhotos]);

  return {
    photos,
    loading,
    error,
    hasMore,
    loadMore,
    refresh
  };
};

export default usePhotos;