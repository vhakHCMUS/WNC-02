import { useState, useEffect, useCallback } from 'react';

/**
 * Custom hook for implementing infinite scroll functionality
 * @param {Function} loadMore - Function to call when user reaches bottom
 * @param {boolean} hasMore - Whether there are more items to load
 * @param {boolean} loading - Whether currently loading
 * @returns {Object} - scroll state and functions
 */
const useInfiniteScroll = (loadMore, hasMore, loading) => {
  const [isFetching, setIsFetching] = useState(false);

  // Handle scroll event
  const handleScroll = useCallback(() => {
    // Check if user has scrolled near the bottom (within 100px)
    const scrollHeight = document.documentElement.scrollHeight;
    const scrollTop = document.documentElement.scrollTop;
    const clientHeight = document.documentElement.clientHeight;
    
    if (scrollTop + clientHeight >= scrollHeight - 100) {
      if (hasMore && !loading && !isFetching) {
        setIsFetching(true);
      }
    }
  }, [hasMore, loading, isFetching]);

  // Set up scroll listener
  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  // Trigger load more when fetching
  useEffect(() => {
    if (!isFetching) return;
    
    const fetchMoreData = async () => {
      await loadMore();
      setIsFetching(false);
    };
    
    fetchMoreData();
  }, [isFetching, loadMore]);

  return {
    isFetching,
    setIsFetching
  };
};

export default useInfiniteScroll;