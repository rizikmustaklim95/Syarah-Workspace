import {createContext, useContext, useEffect, useState, useCallback, useRef, ReactNode} from "react";
import {useSearchParams} from "react-router-dom";

type NavigationGuard = {
  canNavigate: () => boolean;
  onBlock?: () => void;
};

type ScreenNavigationContextType = {
  state: ScreenNavigationState;
  actions: ScreenNavigationActions;
};

type ScreenNavigationState = {
  currentScreen: string;
  previousScreen: string | null;
  navigationHistory: string[];
  isNavigating: boolean;
};

type ScreenNavigationActions = {
  navigateToScreen: (screenName: string, replaceHistory?: boolean) => void;
  navigateToPreviousScreen: (screenName: string, clearForwardHistory?: boolean) => void;
  goBack: () => void;
  setNavigationGuard: (guard: NavigationGuard | null) => void;
  clearHistory: () => void;
  canGoBack: () => boolean;
  setOnNavigateBack: (callback: ((targetScreen: string) => void) | null) => void;
};

const ScreenNavigationContext = createContext<ScreenNavigationContextType | undefined>(undefined);

export function useScreenNavigation() {
  const context = useContext(ScreenNavigationContext);
  if (!context) {
    throw new Error("useScreenNavigation must be used within ScreenNavigationProvider");
  }
  return context;
}

interface ScreenNavigationProviderProps {
  children: ReactNode;
  initialScreen: string;
  baseKey?: string; // Used to namespace history state
  syncWithURL?: boolean; // Whether to sync navigation with URL params
  urlParamName?: string; // Name of the URL param to use (default: "screen")
}

export function ScreenNavigationProvider({
  children,
  initialScreen,
  baseKey = "screen-navigation",
  syncWithURL = false,
  urlParamName = "screen",
}: ScreenNavigationProviderProps) {
  // Read initial screen from URL if syncWithURL is enabled
  const getInitialScreenFromURL = () => {
    if (!syncWithURL || !__IS_CSR__) return initialScreen;

    const params = new URLSearchParams(window.location.search);
    const screenFromURL = params.get(urlParamName);
    return screenFromURL || initialScreen;
  };

  const [currentScreen, setCurrentScreen] = useState<string>(getInitialScreenFromURL());
  const [previousScreen, setPreviousScreen] = useState<string | null>(null);
  const [navigationHistory, setNavigationHistory] = useState<string[]>([getInitialScreenFromURL()]);
  const [isNavigating, setIsNavigating] = useState(false);
  const [searchParams] = useSearchParams();

  const navigationGuardRef = useRef<NavigationGuard | null>(null);
  const isHandlingPopStateRef = useRef(false);
  const onNavigateBackRef = useRef<((targetScreen: string) => void) | null>(null);

  // Initialize browser history state on mount
  useEffect(() => {
    if (__IS_CSR__) {
      const currentState = window.history.state;
      const screenState = {
        [baseKey]: {
          screen: initialScreen,
          timestamp: Date.now(),
        },
      };

      // Replace initial state with our screen state
      window.history.replaceState(
        { ...currentState, ...screenState },
        "",
        window.location.href
      );
    }
  }, [baseKey, initialScreen]);



  // Handle browser back/forward navigation
  useEffect(() => {
    if (!__IS_CSR__) return;

    const handlePopState = (event: PopStateEvent) => {
      // Prevent recursive handling
      if (isHandlingPopStateRef.current) return;
      isHandlingPopStateRef.current = true;

      const state = event.state;
      const screenData = state?.[baseKey];

      if (screenData?.screen) {
        // Check navigation guard
        if (navigationGuardRef.current && !navigationGuardRef.current.canNavigate()) {
          // Block navigation - push current screen back to history
          const currentState = {
            [baseKey]: {
              screen: currentScreen,
              timestamp: Date.now(),
            },
          };

          window.history.pushState(currentState, "", window.location.href);

          if (navigationGuardRef.current.onBlock) {
            navigationGuardRef.current.onBlock();
          }

          isHandlingPopStateRef.current = false;
          return;
        }

        // Detect if this is a forward navigation (screen not in current history)
        const isForwardNavigation = !navigationHistory.includes(screenData.screen);

        // If user pressed forward, prevent it by going back
        if (isForwardNavigation) {
          console.warn('Forward navigation is not allowed. Going back.');
          window.history.back();
          isHandlingPopStateRef.current = false;
          return;
        }

        // Allow navigation
        setIsNavigating(true);
        setPreviousScreen(currentScreen);
        setCurrentScreen(screenData.screen);

        // Update history array - trim to the target screen to remove forward history
        setNavigationHistory((prev) => {
          const screenIndex = prev.lastIndexOf(screenData.screen);
          if (screenIndex !== -1) {
            // Trim history to remove everything after the target screen
            return prev.slice(0, screenIndex + 1);
          }
          // If screen not found in history (shouldn't happen), keep current history
          return prev;
        });

        // Call the navigate back callback if set
        if (onNavigateBackRef.current) {
          onNavigateBackRef.current(screenData.screen);
        }

        setIsNavigating(false);
      }

      isHandlingPopStateRef.current = false;
    };

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, [baseKey, currentScreen, navigationHistory]);

  const navigateToScreen = useCallback(
    (screenName: string, replaceHistory = false) => {
      // Check navigation guard
      if (navigationGuardRef.current && !navigationGuardRef.current.canNavigate()) {
        if (navigationGuardRef.current.onBlock) {
          navigationGuardRef.current.onBlock();
        }
        return;
      }

      setIsNavigating(true);
      setPreviousScreen(currentScreen);
      setCurrentScreen(screenName);

      // Update navigation history
      setNavigationHistory((prev) => {
        if (replaceHistory) {
          return [...prev.slice(0, -1), screenName];
        }
        return [...prev, screenName];
      });

      // Update browser history
      if (__IS_CSR__) {
        const screenState = {
          [baseKey]: {
            previousScreen,
            screen: screenName,
            timestamp: Date.now(),
          },
        };

        // Update URL if syncWithURL is enabled
        let newURL = window.location.href;
        if (syncWithURL) {
          const url = new URL(window.location.href);
          url.searchParams.set(urlParamName, screenName);
          newURL = url.toString();
        }

        if (replaceHistory) {
          window.history.replaceState(screenState, "", newURL);
        } else {
          window.history.pushState(screenState, "", newURL);
        }
      }

      setIsNavigating(false);
    },
    [baseKey, currentScreen, syncWithURL, urlParamName]
  );

  const navigateToPreviousScreen = useCallback(
    (screenName: string, clearForwardHistory = true) => {
      // Check navigation guard
      if (navigationGuardRef.current && !navigationGuardRef.current.canNavigate()) {
        if (navigationGuardRef.current.onBlock) {
          navigationGuardRef.current.onBlock();
        }
        return;
      }

      setIsNavigating(true);
      setPreviousScreen(currentScreen);
      setCurrentScreen(screenName);

      // Clear forward history by trimming navigation history at the target screen
      if (clearForwardHistory) {
        setNavigationHistory((prev) => {
          const screenIndex = prev.lastIndexOf(screenName);
          if (screenIndex !== -1) {
            // Keep history up to and including the target screen
            return prev.slice(0, screenIndex + 1);
          }
          // If screen not found, add it to history
          return [...prev, screenName];
        });
      }

      // Update browser history - REPLACE to prevent forward navigation
      if (__IS_CSR__) {
        const screenState = {
          [baseKey]: {
            screen: screenName,
            timestamp: Date.now(),
          },
        };

        // Replace current state to prevent forward navigation
        window.history.replaceState(screenState, "", window.location.href);
      }

      setIsNavigating(false);
    },
    [baseKey, currentScreen]
  );

  const goBack = useCallback(() => {
    if (__IS_CSR__ && navigationHistory.length > 1) {
      // Check navigation guard
      if (navigationGuardRef.current && !navigationGuardRef.current.canNavigate()) {
        if (navigationGuardRef.current.onBlock) {
          navigationGuardRef.current.onBlock();
        }
        return;
      }

      // The actual navigation will be handled by the popstate event handler
      // which will update currentScreen, previousScreen, and trim the history
      window.history.back();
    }
  }, [navigationHistory.length]);

  const setNavigationGuard = useCallback((guard: NavigationGuard | null) => {
    navigationGuardRef.current = guard;
  }, []);

  const clearHistory = useCallback(() => {
    setNavigationHistory([currentScreen]);
    setPreviousScreen(null);
  }, [currentScreen]);

  const canGoBack = useCallback(() => {
    return navigationHistory.length > 1;
  }, [navigationHistory.length, searchParams]);

  const setOnNavigateBack = useCallback((callback: ((targetScreen: string) => void) | null) => {
    onNavigateBackRef.current = callback;
  }, []);

  const state: ScreenNavigationState = {
    currentScreen,
    previousScreen,
    navigationHistory,
    isNavigating,
  };

  const actions: ScreenNavigationActions = {
    navigateToScreen,
    navigateToPreviousScreen,
    goBack,
    setNavigationGuard,
    clearHistory,
    canGoBack,
    setOnNavigateBack,
  };

  return (
    <ScreenNavigationContext.Provider value={{ state, actions }}>
      {children}
    </ScreenNavigationContext.Provider>
  );
}