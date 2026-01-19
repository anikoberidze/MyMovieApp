import React, { useState } from 'react';
import { Heart, Star } from 'lucide-react';
import { useRouter } from '../hooks/useRouter';
import { IMAGE_BASE_URL } from '../config/api';

export const MovieCard = ({ movie, onFavoriteToggle, isFavorite }) => {
  const { navigate } = useRouter();
  const [imageError, setImageError] = useState(false);

  const posterUrl = movie.poster_path && !imageError
    ? `${IMAGE_BASE_URL}${movie.poster_path}`
    : `https://via.placeholder.com/500x750/6366f1/ffffff?text=${encodeURIComponent(movie.title)}`;

  return (
    <div className="group relative bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 animate-fadeIn">
      <div className="relative aspect-[2/3] overflow-hidden">
        <img
          src={posterUrl}
          alt={movie.title}
          onError={() => setImageError(true)}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
        
        <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-10">
          <button
            onClick={() => navigate(`/movie/${movie.id}`)}
            className="w-full bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-lg font-medium transition-colors duration-200"
          >
            View Details
          </button>
        </div>
      </div>
      
      <button
        onClick={(e) => {
          e.stopPropagation();
          onFavoriteToggle(movie);
        }}
        className="absolute top-3 right-3 p-2 bg-white/90 dark:bg-gray-800/90 rounded-full shadow-lg hover:scale-110 transition-transform duration-200 z-20"
      >
        <Heart
          size={20}
          className={isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-600 dark:text-gray-400'}
        />
      </button>

      <div className="p-4">
        <h3 className="font-bold text-lg mb-2 text-gray-800 dark:text-white truncate">
          {movie.title}
        </h3>
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-1 text-yellow-500">
            <Star size={16} fill="currentColor" />
            <span className="font-semibold">{movie.vote_average?.toFixed(1) || 'N/A'}</span>
          </div>
          <span className="text-gray-500 dark:text-gray-400">
            {movie.release_date?.split('-')[0] || 'TBA'}
          </span>
        </div>
      </div>
    </div>
  );
};