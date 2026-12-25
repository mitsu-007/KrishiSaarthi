import React, { createContext, useContext, useRef } from 'react';
import { useLocation } from 'react-router-dom';

interface NavigationContextType {
  previousPathname: string | null;
}

const NavigationContext = createContext<NavigationContextType>({ previousPathname: null });

export const NavigationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const prevLocationRef = useRef<string | null>(null);
  const currentLocationRef = useRef<string>(location.pathname);

  if (currentLocationRef.current !== location.pathname) {
    prevLocationRef.current = currentLocationRef.current;
    currentLocationRef.current = location.pathname;
  }

  return (
    <NavigationContext.Provider value={{ previousPathname: prevLocationRef.current }}>
      {children}
    </NavigationContext.Provider>
  );
};

export const usePreviousPathname = () => useContext(NavigationContext).previousPathname;
