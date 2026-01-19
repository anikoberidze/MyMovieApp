import React from 'react';
import { MovieCard } from '../components/MovieCard';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useFetch } from '../hooks/useFetch';
import { API_KEY, BASE_URL } from '../config/api';
import { MOCK_MOVIES } from '../data/mockMovies';

export const HomePage = () => {
  const [favorites, setFavorites] = useLocalStorage('favorites', []);
  const apiUrl = API_KEY 
    ? `${BASE_URL}/movie/popular?api_key=${API_KEY}`
    : null;
  
  const { data, loading } = useFetch(apiUrl, [apiUrl]);
  const movies = data?.results || MOCK_MOVIES;

  const toggleFavorite = (movie) => {
    setFavorites(prev => {
      const isFavorite = prev.some(fav => fav.id === movie.id);
      if (isFavorite) {
        return prev.filter(fav => fav.id !== movie.id);
      }
      return [...prev, movie];
    });
  };

  const isFavorite = (movieId) => favorites.some(fav => fav.id === movieId);

  if (loading && API_KEY) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-16 w-16 border-4 border-purple-600 border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="pb-20">
      <div className="mb-8 animate-fadeIn">
        <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">
          Popular Movies
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Discover the most popular movies right now
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
        {movies.map((movie, index) => (
          <div
            key={movie.id}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <MovieCard
              movie={movie}
              onFavoriteToggle={toggleFavorite}
              isFavorite={isFavorite(movie.id)}
            />
          </div>
        ))}
      </div>
    </div>
  );
};