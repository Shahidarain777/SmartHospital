// App.tsx

import React, { useEffect, useState } from 'react';

import { NavigationContainer } from '@react-navigation/native';
import RootNavigator from './src/navigators/RootNavigator';
import store, { persistor, AppDispatch } from './src/redux/store'; // ⬅️ Added AppDispatch here
import { PersistGate } from 'redux-persist/integration/react';
import { Provider, useDispatch, useSelector } from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { loginFromStorage } from './src/redux/slices/authSlice';
import RNRestart from "react-native-restart"; 
import { navigationRef } from './src/navigators/NavigationService';
import GradientBackground from './src/components/GradientBackground';
import { setupInterceptors } from './src/api/setupInterceptors';
import { I18nManager } from 'react-native';
import { fetchTranslations, setLanguage, setTranslations } from './src/redux/slices/i18nSlice';
setupInterceptors();
const AppEntry = () => {
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch() as AppDispatch; // ✅ Cast dispatch here
    const t = useSelector((state:any) => state.i18n.translations);
const {language,direction} = useSelector((s: any) => s.i18n);

    useEffect(() => {
      
   // dispatch(fetchTranslations(current.code)); // or dynamic language
  }, []);

  useEffect(() => {
    const checkToken = async () => {
      try {
        const token = await AsyncStorage.getItem('token');
        if (token) {
          await dispatch(loginFromStorage(token)); // ✅ No TypeScript error now
        }
      } catch (e) {
        console.log('Token check failed:', e);
      } finally {
        setLoading(false);
      }
    };

    checkToken();
    console.log('wwwwApp.tsx',t.welcome_text)
    console.log('cccc',language)
    
    //  dispatch(fetchTranslations(language));
    //  dispatch(setLanguage({language:language,direction:direction}));
  }, []);
  useEffect(() => {
  // ✅ Only fetch translations if they are missing
  if (!t || Object.keys(t).length === 0) {
    dispatch(fetchTranslations(language || 'en'));
  }
}, [language]);

  

  if (loading) return null; // Splash screen placeholder

  return <RootNavigator />;
};

export default function App() {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
         <GradientBackground>
          <NavigationContainer ref={navigationRef}>
            <AppEntry />
          </NavigationContainer>
        </GradientBackground>
      </PersistGate>
    </Provider>
  );
}
