import React from 'react';
import PhotoCard from './PhotoCard';
import LoadingSpinner from './LoadingSpinner';
import ErrorMessage from './ErrorMessage';
import usePhotos from '../hooks/usePhotos';
import useInfiniteScroll from '../hooks/useInfiniteScroll';

/**
 * PhotoGrid component displays a responsive grid of photos with infinite scroll
 */
const PhotoGrid = () => {
  const { photos, loading, error, hasMore, loadMore, refresh } = usePhotos(20);
  
  // Set up infinite scroll
  useInfiniteScroll(loadMore, hasMore, loading);

  // Handle error state
  if (error && photos.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8">
        <ErrorMessage message={error} onRetry={refresh} />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Photo Gallery
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Discover beautiful photos from Lorem Picsum. Click on any photo to view details.
        </p>
      </div>

      {/* Photo Grid */}
      {photos.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 mb-8">
          {photos.map((photo) => (
            <PhotoCard key={photo.id} photo={photo} />
          ))}
        </div>
      )}

      {/* Loading States */}
      {loading && photos.length === 0 && (
        <LoadingSpinner size="lg" text="Loading photos..." />
      )}

      {loading && photos.length > 0 && (
        <LoadingSpinner size="md" text="Loading more photos..." />
      )}

      {/* End of List Message */}
      {!hasMore && photos.length > 0 && (
        <div className="text-center py-8">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-gray-100 rounded-full mb-4">
            <svg
              className="w-6 h-6 text-gray-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <p className="text-gray-600">
            You've reached the end! 🎉
          </p>
          <p className="text-sm text-gray-500 mt-1">
            {photos.length} photos loaded
          </p>
        </div>
      )}

      {/* Error state for additional loads */}
      {error && photos.length > 0 && (
        <div className="mt-8">
          <ErrorMessage 
            message="Failed to load more photos" 
            onRetry={() => loadMore()} 
          />
        </div>
      )}
    </div>
  );
};

export default PhotoGrid;