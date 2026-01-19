import React, { useState } from 'react';
import { Heart, Star, Calendar, Clock } from 'lucide-react';
import { Modal } from '../components/Modal';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useFetch } from '../hooks/useFetch';
import { API_KEY, BASE_URL, IMAGE_BASE_URL } from '../config/api';
import { MOCK_MOVIES } from '../data/mockMovies';

export const MovieDetailsPage = ({ params }) => {
  const movieId = params[1];
  const [favorites, setFavorites] = useLocalStorage('favorites', []);
  const [showModal, setShowModal] = useState(false);
  const [imageError, setImageError] = useState(false);
  
  const apiUrl = API_KEY 
    ? `${BASE_URL}/movie/${movieId}?api_key=${API_KEY}`
    : null;
  
  const { data: movie, loading } = useFetch(apiUrl, [movieId]);
  const movieData = movie || MOCK_MOVIES.find(m => m.id === parseInt(movieId));

  const toggleFavorite = () => {
    if (!movieData) return;
    setFavorites(prev => {
      const isFavorite = prev.some(fav => fav.id === movieData.id);
      if (isFavorite) {
        return prev.filter(fav => fav.id !== movieData.id);
      }
      return [...prev, movieData];
    });
  };

  const isFavorite = movieData && favorites.some(fav => fav.id === movieData.id);

  if (loading && API_KEY) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-16 w-16 border-4 border-purple-600 border-t-transparent" />
      </div>
    );
  }

  if (!movieData) {
    return (
      <div className="text-center py-16">
        <p className="text-gray-600 dark:text-gray-400 text-lg">Movie not found</p>
      </div>
    );
  }

  const backdropUrl = movieData.backdrop_path && !imageError
    ? `${IMAGE_BASE_URL}${movieData.backdrop_path}`
    : `https://via.placeholder.com/1280x720/6366f1/ffffff?text=${encodeURIComponent(movieData.title)}`;

  return (
    <div className="pb-20 animate-fadeIn">
      <div className="relative rounded-2xl overflow-hidden mb-8 shadow-2xl">
        <div className="aspect-video">
          <img
            src={backdropUrl}
            alt={movieData.title}
            onError={() => setImageError(true)}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/60 to-transparent" />
        </div>
        
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
            {movieData.title}
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-white/90">
            <div className="flex items-center gap-2">
              <Star size={20} fill="currentColor" className="text-yellow-400" />
              <span className="text-lg font-semibold">{movieData.vote_average?.toFixed(1)}/10</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar size={20} />
              <span>{movieData.release_date}</span>
            </div>
            {movieData.runtime && (
              <div className="flex items-center gap-2">
                <Clock size={20} />
                <span>{movieData.runtime} min</span>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-6">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">Overview</h2>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              {movieData.overview}
            </p>
          </div>

          {movieData.genres && movieData.genres.length > 0 && (
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
              <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">Genres</h2>
              <div className="flex flex-wrap gap-2">
                {movieData.genres.map(genre => (
                  <span
                    key={genre.id}
                    className="px-4 py-2 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded-full text-sm font-medium"
                  >
                    {genre.name}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="space-y-4">
          <button
            onClick={toggleFavorite}
            className={`w-full py-3 px-6 rounded-xl font-semibold transition-all duration-200 flex items-center justify-center gap-2 ${
              isFavorite
                ? 'bg-red-500 hover:bg-red-600 text-white'
                : 'bg-purple-600 hover:bg-purple-700 text-white'
            }`}
          >
            <Heart size={20} fill={isFavorite ? 'currentColor' : 'none'} />
            {isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
          </button>

          <button
            onClick={() => setShowModal(true)}
            className="w-full py-3 px-6 rounded-xl font-semibold bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors duration-200"
          >
            Watch Trailer
          </button>
        </div>
      </div>

      <Modal isOpen={showModal} onClose={() => setShowModal(false)}>
        <div className="p-8">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
            {movieData.title} - Trailer
          </h2>
          <div className="aspect-video bg-gray-200 dark:bg-gray-700 rounded-lg flex items-center justify-center">
            <p className="text-gray-600 dark:text-gray-400">
              Trailer player would be embedded here
            </p>
          </div>
        </div>
      </Modal>
    </div>
  );
};