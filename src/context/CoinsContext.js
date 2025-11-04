import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage'; // ✅ Import correcto

const CoinsContext = createContext();

export const useCoins = () => {
  const context = useContext(CoinsContext);
  if (!context) {
    throw new Error('useCoins debe ser usado dentro de un CoinsProvider');
  }
  return context;
};

export const CoinsProvider = ({ children }) => {
  const [manekiCoins, setManekiCoins] = useState(10000);
  const [transactions, setTransactions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Cargar datos guardados al iniciar
  useEffect(() => {
    loadCoinsData();
  }, []);

  const loadCoinsData = async () => {
    try {
      setIsLoading(true);
      const [savedCoins, savedTransactions] = await Promise.all([
        AsyncStorage.getItem('manekiCoins'),
        AsyncStorage.getItem('coinTransactions')
      ]);
      
      if (savedCoins) {
        setManekiCoins(parseInt(savedCoins));
      }
      if (savedTransactions) {
        setTransactions(JSON.parse(savedTransactions));
      }
    } catch (error) {
      console.log('Error cargando datos de fichas:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const saveCoinsData = async (coins, newTransactions) => {
    try {
      await Promise.all([
        AsyncStorage.setItem('manekiCoins', coins.toString()),
        AsyncStorage.setItem('coinTransactions', JSON.stringify(newTransactions))
      ]);
    } catch (error) {
      console.log('Error guardando datos de fichas:', error);
    }
  };

  const addCoins = (amount, description = 'Depósito') => {
    const newBalance = manekiCoins + amount;
    const newTransaction = {
      id: Date.now().toString(),
      amount: amount,
      type: 'deposit',
      description: description,
      date: new Date().toISOString(),
      balance: newBalance
    };

    const updatedTransactions = [newTransaction, ...transactions.slice(0, 49)];
    setManekiCoins(newBalance);
    setTransactions(updatedTransactions);
    saveCoinsData(newBalance, updatedTransactions);
    
    return newBalance;
  };

  const subtractCoins = (amount, description = 'Apuesta') => {
    if (manekiCoins < amount) {
      throw new Error('Fondos insuficientes');
    }

    const newBalance = manekiCoins - amount;
    const newTransaction = {
      id: Date.now().toString(),
      amount: amount,
      type: 'withdrawal',
      description: description,
      date: new Date().toISOString(),
      balance: newBalance
    };

    const updatedTransactions = [newTransaction, ...transactions.slice(0, 49)];
    setManekiCoins(newBalance);
    setTransactions(updatedTransactions);
    saveCoinsData(newBalance, updatedTransactions);
    
    return newBalance;
  };

  const resetCoins = () => {
    const initialCoins = 10000;
    setManekiCoins(initialCoins);
    setTransactions([]);
    saveCoinsData(initialCoins, []);
  };

  const getTransactionHistory = (limit = 50) => {
    return transactions.slice(0, limit);
  };

  const canAfford = (amount) => manekiCoins >= amount;

  const getDailyBonus = () => {
    const bonusAmount = 1000;
    return addCoins(bonusAmount, 'Bono diario');
  };

  const value = {
    manekiCoins,
    transactions,
    isLoading,
    addCoins,
    subtractCoins,
    resetCoins,
    getTransactionHistory,
    canAfford,
    getDailyBonus // ✅ Asegúrate de que esté incluido aquí
  };

  return (
    <CoinsContext.Provider value={value}>
      {children}
    </CoinsContext.Provider>
  );
};