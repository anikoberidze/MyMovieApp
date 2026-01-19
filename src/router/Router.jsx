import React, { createContext, useState, useEffect, useContext } from 'react';

export const RouterContext = createContext();

export const Router = ({ children }) => {
  const [currentPath, setCurrentPath] = useState(window.location.hash.slice(1) || '/');

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPath(window.location.hash.slice(1) || '/');
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = (path) => {
    window.location.hash = path;
    setCurrentPath(path);
  };

  return (
    <RouterContext.Provider value={{ currentPath, navigate }}>
      {children}
    </RouterContext.Provider>
  );
};

export const Route = ({ path, component: Component }) => {
  const { currentPath } = useContext(RouterContext);
  
  if (path instanceof RegExp) {
    const match = currentPath.match(path);
    return match ? <Component params={match} /> : null;
  }
  
  return currentPath === path ? <Component /> : null;
};