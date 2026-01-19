import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { MovieCard } from '../components/MovieCard';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { API_KEY, BASE_URL } from '../config/api';
import { MOCK_MOVIES } from '../data/mockMovies';

export const SearchPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [favorites, setFavorites] = useLocalStorage('favorites', []);

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      setHasSearched(false);
      return;
    }

    setIsSearching(true);
    setHasSearched(true);
    
    if (API_KEY) {
      try {
        const response = await fetch(
          `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(searchQuery)}`
        );
        const data = await response.json();
        setSearchResults(data.results || []);
      } catch (error) {
        console.error('Search error:', error);
        setSearchResults([]);
      }
    } else {
      const filtered = MOCK_MOVIES.filter(movie =>
        movie.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setSearchResults(filtered);
    }
    
    setIsSearching(false);
  };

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

  return (
    <div className="pb-20">
      <div className="mb-8 animate-fadeIn">
        <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">
          Search Movies
        </h2>
        
        <div className="relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            placeholder="Search for movies..."
            className="w-full px-6 py-4 pr-14 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-white focus:border-purple-500 dark:focus:border-purple-400 focus:outline-none transition-colors duration-200"
          />
          <button
            onClick={handleSearch}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors duration-200"
          >
            <Search size={20} />
          </button>
        </div>
      </div>

      {isSearching && (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-purple-600 border-t-transparent" />
        </div>
      )}

      {!isSearching && searchResults.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
          {searchResults.map((movie, index) => (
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
      )}

      {!isSearching && hasSearched && searchResults.length === 0 && (
        <div className="text-center py-16 animate-fadeIn">
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            No results found for "{searchQuery}"
          </p>
        </div>
      )}

      {!isSearching && !hasSearched && (
        <div className="text-center py-16 animate-fadeIn">
          <Search size={64} className="mx-auto mb-4 text-gray-300 dark:text-gray-600" />
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            Search for your favorite movies
          </p>
        </div>
      )}
    </div>
  );
};