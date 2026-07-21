import React, { createContext, useContext, useState } from 'react';
import { citiesData } from '../data/citiesData';

const CityContext = createContext();

export const CityProvider = ({ children }) => {
  const [selectedCity, setSelectedCity] = useState(citiesData[0]); // Default Delhi

  return (
    <CityContext.Provider value={{ selectedCity, setSelectedCity, citiesData }}>
      {children}
    </CityContext.Provider>
  );
};

export const useCity = () => useContext(CityContext);
