# 🎬 Filmcraft - Movie Discovery Web Application

A modern, responsive movie discovery application built with React.

## ✨ Features

- 🎥 Browse popular movies
- 🔍 Search for movies by title
- ❤️ Add movies to favorites
- 🌓 Dark/Light theme toggle
- 📱 Fully responsive design
- 🎨 Smooth animations and transitions
- 💾 LocalStorage for data persistence
- 🎬 Detailed movie information pages

## 🛠️ Technologies Used

- **React** - UI library
- **React Hooks** - State management (useState, useEffect, useContext, custom hooks)
- **React Router** - Custom hash-based routing
- **Tailwind CSS** - Styling
- **LocalStorage** - Data persistence
- **Lucide React** - Icons
- **TMDB API** - Movie data (optional)

## 📦 Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd filmcraft
```

2. Install dependencies:
```bash
npm install
```

3. (Optional) Add TMDB API key:
   - Get a free API key from [TMDB](https://www.themoviedb.org/settings/api)
   - Open `src/config/api.js`
   - Replace empty string with your API key

4. Start the development server:
```bash
npm start
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📁 Project Structure
```
filmcraft/
├── public/
│   └── index.html
├── src/
│   ├── components/        # Reusable UI components
│   │   ├── Layout.jsx
│   │   ├── MovieCard.jsx
│   │   └── Modal.jsx
│   ├── pages/            # Page components
│   │   ├── HomePage.jsx
│   │   ├── SearchPage.jsx
│   │   ├── FavoritesPage.jsx
│   │   └── MovieDetailsPage.jsx
│   ├── hooks/            # Custom React hooks
│   │   ├── useLocalStorage.js
│   │   ├── useFetch.js
│   │   └── useRouter.js
│   ├── context/          # React Context
│   │   └── ThemeContext.jsx
│   ├── router/           # Custom routing
│   │   └── Router.jsx
│   ├── data/             # Mock data
│   │   └── mockMovies.js
│   ├── config/           # Configuration
│   │   └── api.js
│   ├── App.jsx           # Main app component
│   ├── index.js          # Entry point
│   └── index.css         # Global styles
├── package.json
└── README.md
```

## 🎯 Features Implemented

### Required Features ✅
- ✅ 3+ pages (Home, Search, Favorites, Movie Details)
- ✅ Functional components only
- ✅ React Hooks (useState, useEffect, useContext, custom hooks)
- ✅ Custom Router implementation
- ✅ API integration (TMDB API with fallback to mock data)
- ✅ LocalStorage for favorites and theme
- ✅ Responsive design (mobile-first approach)
- ✅ Animations and modal windows
- ✅ Clean folder structure

### Bonus Features ⭐
- ⭐ Dark/Light theme toggle
- ⭐ Multiple custom hooks
- ⭐ Context API for state management
- ⭐ Advanced animations

## 🎨 Design Features

- Purple accent color theme
- Smooth hover effects and transitions
- Card-based layout
- Bottom navigation for mobile
- Sticky header
- Loading states
- Empty states with helpful messages
- Gradient overlays
- Backdrop blur effects

## 📱 Responsive Breakpoints

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## 🔧 Custom Hooks

- `useLocalStorage` - Persist data to localStorage
- `useFetch` - Fetch data from APIs
- `useRouter` - Navigation and routing
- `useTheme` - Theme management

## 🚀 Build for Production
```bash
npm run build
```

## 📝 License

MIT

## 👨‍💻 Author

ani

---

Made with ❤️ and React