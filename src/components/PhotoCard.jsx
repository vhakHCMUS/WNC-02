import React from 'react';
import { useNavigate } from 'react-router-dom';

/**
 * PhotoCard component displays a single photo thumbnail with author info
 * @param {Object} photo - Photo object from Lorem Picsum API
 */
const PhotoCard = ({ photo }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/photos/${photo.id}`);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleClick();
    }
  };

  return (
    <div
      className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer transform transition-transform duration-200 hover:scale-105 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
      onClick={handleClick}
      onKeyDown={handleKeyPress}
      tabIndex={0}
      role="button"
      aria-label={`View photo by ${photo.author}`}
    >
      <div className="aspect-w-16 aspect-h-12 bg-gray-200">
        <img
          src={photo.download_url}
          alt={`Photo by ${photo.author}`}
          className="w-full h-48 object-cover"
          loading="lazy"
          onError={(e) => {
            e.target.src = `https://via.placeholder.com/400x300/cccccc/999999?text=Image+Not+Found`;
          }}
        />
      </div>
      <div className="p-4">
        <h3 className="text-sm font-medium text-gray-900 truncate">
          Photo #{photo.id}
        </h3>
        <p className="text-sm text-gray-600 mt-1">
          By <span className="font-medium">{photo.author}</span>
        </p>
        <div className="mt-2 text-xs text-gray-500">
          {photo.width} × {photo.height}
        </div>
      </div>
    </div>
  );
};

export default PhotoCard;