/**
 * @file App.tsx
 * @description Root application component that initializes core app functionality
 * including fonts, internationalization, Redux store, and navigation.
 */

import { ThemeProvider } from '@/context/ThemeContext';
import "@/lang";
import Routes from '@/navigation/Routes';
import store from "@/redux/store";
import { getLocalItem } from "@/utils/checkStorage";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";
import React, { useEffect } from 'react';
import { I18nManager } from "react-native";
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from "react-redux";
/**
 * Main application component that serves as the entry point for the app.
 * 
 * @returns {JSX.Element | null} The rendered app or null during font loading
 */
const App = () => {
    /**
     * Load custom fonts using Expo's useFonts hook
     * 
     * @remarks
     * The app uses Inter font family with various weights
     * loaded asynchronously at startup
     * 
     * @returns {[boolean, Error | null]} Tuple containing loading status and potential error
     */
    const [loaded, error] = useFonts({
        "Inter-Regular": require("./src/assets/fonts/Inter-Regular.ttf"),
        "Inter-Bold": require("./src/assets/fonts/Inter-Bold.ttf"),
        "Inter-Medium": require("./src/assets/fonts/Inter-Medium.ttf"),
        "Inter-SemiBold": require("./src/assets/fonts/Inter-SemiBold.ttf"),
    });

    /**
     * Setup effect hook that runs on component mount and when font loading status changes
     * 
     * @effects
     * - Configures RTL behavior (currently disabled for manual control)
     * - Initializes storage by retrieving persisted user settings
     * - Hides the splash screen once fonts are loaded or an error occurs
     */
    useEffect(() => {

        I18nManager.allowRTL(false);
        I18nManager.forceRTL(false);

        getLocalItem();

        if (loaded || error) {
            SplashScreen.hideAsync();
        }
    }, [loaded, error]);

    if (!loaded && !error) {
        return null;
    }

    const queryClient = new QueryClient();
    return (
        <SafeAreaProvider>
            <Provider store={store}>
                <ThemeProvider>
                    <QueryClientProvider client={queryClient}>
                        <Routes />
                    </QueryClientProvider>
                </ThemeProvider>
            </Provider>
        </SafeAreaProvider>
    );
};

export default App;
