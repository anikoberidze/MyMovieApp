import React from 'react';
import { Heart } from 'lucide-react';
import { MovieCard } from '../components/MovieCard';
import { useLocalStorage } from '../hooks/useLocalStorage';

export const FavoritesPage = () => {
  const [favorites, setFavorites] = useLocalStorage('favorites', []);

  const toggleFavorite = (movie) => {
    setFavorites(prev => prev.filter(fav => fav.id !== movie.id));
  };

  return (
    <div className="pb-20">
      <div className="mb-8 animate-fadeIn">
        <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">
          My Favorites
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          {favorites.length} {favorites.length === 1 ? 'movie' : 'movies'} saved
        </p>
      </div>

      {favorites.length === 0 ? (
        <div className="text-center py-16 animate-fadeIn">
          <Heart size={64} className="mx-auto mb-4 text-gray-300 dark:text-gray-600" />
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            No favorites yet. Start adding movies you love!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
          {favorites.map((movie, index) => (
            <div
              key={movie.id}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <MovieCard
                movie={movie}
                onFavoriteToggle={toggleFavorite}
                isFavorite={true}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};