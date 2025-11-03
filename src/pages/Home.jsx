import React from 'react';
import PhotoGrid from '../components/PhotoGrid';

/**
 * Home page displays the main photo gallery
 */
const Home = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <PhotoGrid />
    </div>
  );
};

export default Home;